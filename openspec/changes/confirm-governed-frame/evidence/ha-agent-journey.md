# Human Acceptance journey for governed-frame confirmation

This is the single chronological owner-facing acceptance surface for the final Item 1 contract. It preserves the actual agent-visible exchange from the delivery diagnostic. Candidate output was diagnostic only; direct Governance and the owner's execution direction supplied authority. Values that identify the private runtime session are replaced consistently with `<REDACTED_PRIVATE_VALUE>`, and machine-local home paths use `<REDACTED_HOME>`; no semantic frame, command result, digest, or governed decision is redacted. Recorded byte counts and digests identify the original private packet before those display-only redactions.

## 1. Owner input, classification, and governing reads

- **Owner acceptance: pending:** The owner input was `Excute`, approving Change Execute for Tasks 18.1–18.8.
- **Diagnostic:** Direct Governance classified the request as BUILD/CHANGE and bounded execution to reviewed-plan checkpoint `0ed38de95a834bad121b5517ef9eed3e7ad3438e`.
- **Diagnostic:** Before mutation, the agent read root `AGENTS.md`, complete Governance, Change Execute, upstream Apply, the OpenSpec integration guide, the reviewed proposal/design/specifications/tasks, and the triggered coding, architecture, evidence, documentation, operations, roadmap, review, and same-context rewrite rules.
- **Diagnostic:** The candidate mechanism was under development. It supplied no authority and did not replace those reads.

## 2. Invocation-scoped safety

Command:

```sh
./osgk governance.confirm-frame --safety
```

- **Generated result:** `status: safety-fallback`, action `governance.confirm-frame`, fallback `.openspec-kit/GOVERNANCE.md`.
- **Diagnostic:** The result granted no authority and used no candidate frame, result, or renderer. The no-fallback case returned `safety-fallback-unavailable` without candidate fallthrough.

## 3. Retrieval descriptor

Command:

```sh
./osgk governance.confirm-frame retrieve --change confirm-governed-frame
```

Complete privacy-safe descriptor:

```json
{
  "action": "governance.confirm-frame",
  "packet": "3b79ee2c229fc98f9a495c02c763ca4f2110bd58b22daca2e02e0abf068e3f15",
  "path": "<REDACTED_PRIVATE_VALUE>",
  "bytes": 51852,
  "sha256": "3b79ee2c229fc98f9a495c02c763ca4f2110bd58b22daca2e02e0abf068e3f15",
  "manifest": [
    "procedure",
    "action",
    "prior-record",
    "observations",
    "canonical-rules",
    "submission"
  ],
  "expectedMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE"
}
```

- **Diagnostic:** `wc -c` returned 51852 bytes.
- **Diagnostic:** `sha256sum` returned `3b79ee2c229fc98f9a495c02c763ca4f2110bd58b22daca2e02e0abf068e3f15`, matching the descriptor.

## 4. Complete packet received by the agent

The following is the complete packet content, including its terminal completion marker. Only private runtime identifiers were redacted as described above.

```text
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
  "sections": [
    {
      "id": "procedure",
      "value": [
        "Interpret the newest owner message already present in the conversation.",
        "Before development-frame retrieval, handle an ordinary accepted operation under its own contract and handle no-action input read-only; neither uses this submission.",
        "Retrieval has already occurred; do not invoke retrieval again because the included Governance text describes the normal entry path.",
        "Read this complete packet, its declared schemas, the selected skill, and only the triggered standards before judgment.",
        "Use observations as current mechanical evidence only; compare the prior record historically and do not treat either as permission.",
        "Apply every canonical rule to the newest owner message and the current target.",
        "Submit one complete judgment through standard input or one named file using the submission schemas and exactly one retain, replace, or unresolved decision for every frame section.",
        "Retain only with a current applicability reason; replace with the complete section; use unresolved when necessary meaning cannot be qualified.",
        "Stop consequential work when unresolved meaning can affect permission, scope, route, or safety.",
        "On an uncertain response recover the accepted revision or replay the identical judgment; do not apply an accepted judgment twice.",
        "Render the returned header before substantive content and render control return from the resulting frame plus fresh observations and the actual disposition."
      ]
    },
    {
      "id": "action",
      "value": {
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
          "Interpret the newest owner message already present in the conversation.",
          "Before development-frame retrieval, handle an ordinary accepted operation under its own contract and handle no-action input read-only; neither uses this submission.",
          "Retrieval has already occurred; do not invoke retrieval again because the included Governance text describes the normal entry path.",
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
    },
    {
      "id": "prior-record",
      "value": null
    },
    {
      "id": "observations",
      "value": [
        {
          "schema": "osgk-observation/v1",
          "definition": "repository.identity",
          "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "supplier": "git",
          "source": "git rev-parse --show-toplevel",
          "limitation": "Identifies a repository; it does not establish authority or readiness.",
          "freshness": "session-binding",
          "failure": "unknown",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.706Z",
          "dependencies": {
            "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
          }
        },
        {
          "schema": "osgk-observation/v1",
          "definition": "worktree.identity",
          "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "supplier": "git",
          "source": "realpath(repository root)",
          "limitation": "Identifies the canonical worktree only.",
          "freshness": "session-binding",
          "failure": "blocker",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.707Z",
          "dependencies": {
            "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
            "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
          }
        },
        {
          "schema": "osgk-observation/v1",
          "definition": "git.branch",
          "value": "change/confirm-governed-frame",
          "supplier": "git",
          "source": "git branch --show-current",
          "limitation": "Branch identity does not activate a phase.",
          "freshness": "every-confirmation",
          "failure": "unknown",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.707Z",
          "dependencies": {
            "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
          }
        },
        {
          "schema": "osgk-observation/v1",
          "definition": "git.head",
          "value": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
          "supplier": "git",
          "source": "git rev-parse HEAD",
          "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
          "freshness": "every-confirmation",
          "failure": "blocker",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.707Z",
          "dependencies": {
            "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
          }
        },
        {
          "schema": "osgk-observation/v1",
          "definition": "git.changes",
          "value": [
            " M .agents/skills/osgk-change-complete/SKILL.md",
            " M .agents/skills/osgk-change-execute/SKILL.md",
            " M .agents/skills/osgk-change-initiate/SKILL.md",
            " M .agents/skills/osgk-change-review/SKILL.md",
            " M .agents/skills/osgk-change-update/SKILL.md",
            " M .openspec-kit/GOVERNANCE.md",
            " M .openspec-kit/bin/governance-confirm-frame.mjs",
            " M .openspec-kit/bin/osgk.mjs",
            " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
            " M .openspec-kit/config/agent-actions/schemas/authority.schema.json",
            " M .openspec-kit/config/agent-actions/schemas/governed-frame.schema.json",
            " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
            " D .openspec-kit/config/agent-actions/schemas/relationship.schema.json",
            " D .openspec-kit/config/agent-actions/schemas/validity.schema.json",
            " M .openspec-kit/docs/agent-action-runtime.md",
            " M .openspec-kit/lib/agent-action-runtime/action.mjs",
            " D .openspec-kit/lib/agent-action-runtime/config.mjs",
            " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
            " M .openspec-kit/lib/agent-action-runtime/facts.mjs",
            " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
            " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
            " M .openspec-kit/lib/agent-action-runtime/render.mjs",
            " M .openspec-kit/lib/agent-action-runtime/snapshot.mjs",
            " M .openspec-kit/lib/governance-qualification/suppliers.mjs",
            " M .openspec-kit/templates/agents-block.md",
            " D .osgk/config.yaml",
            " M .osgk/governed-frame.yaml",
            " M AGENTS.md",
            " M tests/agent-action-runtime.test.mjs",
            " M tests/documentation-target-review.test.mjs"
          ],
          "supplier": "git",
          "source": "git status --porcelain=v1 --untracked-files=all",
          "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
          "freshness": "every-confirmation",
          "failure": "blocker",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.707Z",
          "dependencies": {
            "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
            "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
          }
        },
        {
          "schema": "osgk-observation/v1",
          "definition": "runtime.codex-paseo",
          "value": {
            "status": "supported",
            "codexThread": "<REDACTED_PRIVATE_VALUE>",
            "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
          },
          "supplier": "environment",
          "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
          "limitation": "Environment bindings identify only the supported development adapter.",
          "freshness": "every-confirmation",
          "failure": "unsupported",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.707Z",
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
            "codexThread": "<REDACTED_PRIVATE_VALUE>",
            "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
          },
          "supplier": "caller",
          "source": "current user, repository, worktree, Codex thread, Paseo agent",
          "limitation": "A matching binding permits lookup, not inheritance or authority.",
          "freshness": "every-confirmation",
          "failure": "blocker",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.707Z",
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
            "value": "contributionRecords:\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/proposal.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/design.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/tasks.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/agent-action-runtime/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governance-action-qualification/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governed-work/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/plan-review.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/lib/agent-action-runtime/facts.mjs\"\n  - action: \"change-execute\"\n    path: \"tests/agent-action-runtime.test.mjs\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/docs/agent-action-runtime.md\"\n  - action: \"change-execute\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-review\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\nframe:\n  authority:\n    permission: \"exact-correction\"\n    provenance:\n      - \"owner final simplification handoff at 757d58f4\"\n      - \"owner instruction: proceed\"\n      - \"Change Review Stage 2 exact correction packet\"\n      - \"trusted full-Governance review; candidate diagnostic supplied no authority\"\n      - \"presiding Plan Review accepted external Stage 1 findings at cc91d32f\"\n      - \"bounded Plan Review restored omitted accepted scenarios after 84c64abe\"\n    scope:\n      - \"existing confirm-governed-frame planning artifacts and lifecycle records\"\n    sequence: []\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  relationships:\n    - identity: \"roadmaps/cli-agent-actions#item-1\"\n      kind: \"roadmap\"\n      status: \"qualified\"\n    - kind: \"other\"\n      status: \"absent\"\n    - kind: \"unknown\"\n      status: \"unknown\"\n  schema: \"osgk-governed-frame/v1\"\n  target: \"confirm-governed-frame\"\n  validity:\n    dependencies:\n      - kind: \"reviewed-delivery\"\n        value: \"757d58f4e2616245985932f8e408e4ebf1006e03\"\n      - kind: \"reviewed-plan\"\n        value: \"9d8622257d3d9cca22cfad4109faf29bdffe2cd4\"\n      - kind: \"governance-safety\"\n        value: \"full-governance\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
          },
          "supplier": "git",
          "source": "git show observed HEAD root governed-frame snapshot",
          "limitation": "File presence associates committed content only; it authenticates no governed event.",
          "freshness": "head-bound",
          "failure": "qualified-absence",
          "applicability": "always",
          "observedAt": "2026-09-16T01:07:23.707Z",
          "dependencies": {
            "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
            "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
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
          "supplier": "osgk-preflight",
          "source": "OpenSpec compatibility preflight",
          "limitation": "Runtime identity does not establish plan quality.",
          "freshness": "invocation",
          "failure": "unknown",
          "applicability": "openspec-target",
          "observedAt": "2026-09-16T01:07:32.703Z",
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
          "supplier": "osgk-preflight",
          "source": "OpenSpec Doctor",
          "limitation": "Health does not establish readiness.",
          "freshness": "invocation",
          "failure": "blocker",
          "applicability": "openspec-target",
          "observedAt": "2026-09-16T01:07:32.703Z",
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
          "supplier": "osgk-preflight",
          "source": "OpenSpec schema diagnostics",
          "limitation": "Schema identity does not establish plan quality.",
          "freshness": "invocation",
          "failure": "conflict",
          "applicability": "openspec-target",
          "observedAt": "2026-09-16T01:07:32.704Z",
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
          "supplier": "openspec",
          "source": "Status and Apply Instructions",
          "limitation": "Identity agreement grants no authority.",
          "freshness": "invocation",
          "failure": "conflict",
          "applicability": "openspec-change",
          "observedAt": "2026-09-16T01:07:32.704Z",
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
          "supplier": "openspec-status",
          "source": "Status artifact inventory",
          "limitation": "Artifact presence is structural only.",
          "freshness": "invocation",
          "failure": "unknown",
          "applicability": "openspec-change",
          "observedAt": "2026-09-16T01:07:32.704Z",
          "dependencies": {
            "change": "confirm-governed-frame"
          }
        },
        {
          "schema": "osgk-observation/v1",
          "definition": "plan.progress",
          "value": {
            "total": 106,
            "complete": 98,
            "remaining": 8,
            "state": "ready"
          },
          "supplier": "openspec-apply",
          "source": "Apply task progress",
          "limitation": "Task state is not proof review or acceptance.",
          "freshness": "invocation",
          "failure": "unknown",
          "applicability": "openspec-change",
          "observedAt": "2026-09-16T01:07:32.704Z",
          "dependencies": {
            "change": "confirm-governed-frame"
          }
        }
      ]
    },
    {
      "id": "canonical-rules",
      "value": [
        {
          "id": "governance.frame-definition",
          "path": ".openspec-kit/GOVERNANCE.md",
          "anchor": "## Understand the governed frame",
          "endAnchor": "## Establish the frame once and process later messages within it",
          "applicability": "always",
          "sha256": "3e2a3f2348c137aa9fa391feebd66c65031d0a393a2302355f685ca476b952e8",
          "text": "## Understand the governed frame\n\nA **governed frame** is the verified snapshot of the work, its current\nposition, and the agent's authority. Keep it visible and reconstructable from\ndurable records. Do not create hidden session state, a controller, or a\nlifecycle database.\n\nThe governed frame contains only these semantic fields:\n\n- **Target:** Exact objective, OpenSpec change, documentation surface, or\n  prompt-driven subject, plus its optional qualified roadmap relationship. The\n  owner message proposes it; the selected artifact or action skill verifies it.\n- **Authority:** Current permission: read-only assessment, bounded mutation,\n  exact correction, or exact sequence. Authority is the sole owner of current\n  permission and prospective or pre-authorized sequences, including retained\n  gates, conditions, required returns, stops, exclusions, pauses, revocations,\n  and provenance. Use current Direction and durable approval or decision records.\nMechanical observations, compatibility projections, session status, history,\nand generic validity data stay outside the frame. Approved scope comes from\nauthority. Current observations and packet identity support applicability but\nnever become another semantic owner.\n\nThe live session record separately owns outstanding owner decisions, current\nblockers, the recommended next action, and the control-return reason. If one of\nthose values limits permission, reflect that restriction in authority or its\ncanonical durable owner.\n\nLifecycle position or gate, current phase, operating mode, approved scope,\ntrusted checkpoint, and an Authorized sequence shown to current consumers form\nthe qualified compatibility projection. The sequence is projected from\nauthority; these fields are not another writable authority or status source.\nOpenSpec status, tasks, evidence, review records, checkpoints, the qualified\ntarget, and roadmap relationships support their qualification. Only the current\nconversation enters a phase, and observed HEAD remains distinct from the trusted\ncheckpoint.\n\nRoadmaps, OpenSpec artifacts, support records, owner decisions, and Git\ncheckpoints provide evidence for the frame. They never activate a phase,\napprove an action, or authorize mutation by themselves.\n\nPrefer each field's named authoritative source over summaries or remembered\nstate. Current owner Direction replaces earlier authority only for its exact\nqualified result. If authoritative sources conflict, mark the field\nconflicting and requalify it through the current lifecycle owner; do not route\nor mutate from that field."
        },
        {
          "id": "governance.frame-and-route",
          "path": ".openspec-kit/GOVERNANCE.md",
          "anchor": "## Establish the frame once and process later messages within it",
          "endAnchor": "## Apply exact owner overrides",
          "applicability": "always",
          "sha256": "254ce99666a1e235ebad10e99393a4257069f747ba9c65c353f99324741d7d85",
          "text": "## Establish the frame once and process later messages within it\n\nComplete the procedure below for the first message about a target or when a\nrequalification trigger occurs. For a related later message, classify it,\npreserve every reliable frame field, and perform only the qualification,\nauthority, action, or stop steps it requires.\n\nAfter this contract establishes or requalifies a complete reliable frame, use\nthe managed `AGENTS.md` kernel for the related continuation cases it names.\nDo not reread this contract merely to resume already-authorized in-phase work,\napply an exact recorded owner decision, or route the owner's separate request\nfor the exact next lifecycle action recorded by the current gate or authorized\nsequence. Frame reuse preserves qualified facts; by itself it never supplies\nmissing approval, invokes a skill, enters a phase, or skips that skill's exact\ngate.\n\nWhen work modifies or migrates a governed task, transition, CLI, or this\nconfirmation path, bypass the affected mechanism and consult the known root or\nlast-reliable Governance, skill, standard, and workflow records directly. For\nan unaffected installed dispatcher, `--safety` may point to an action-declared\nqualified Markdown fallback without using candidate frame, result, or renderer\nstate. The dispatcher validates only containment, ordinary non-link file type,\nand readability; it grants no authority. An unavailable or unqualified\nfallback returns `safety-fallback-unavailable` and never falls through to the\ncandidate action. Resume ordinary confirmation only after reviewed delivery,\napplicable Human Acceptance, and an explicit scoped owner decision. This rule\nadds no persistent mode, restoration configuration, controller, or registry.\n\nOn the supported Codex-through-Paseo development path, first classify the\nnewest input. An ordinary accepted operation or no-action Question/Feedback\ncontinues read-only under its own contract without development-frame retrieval\nor submission. For BUILD/CHANGE, and only when the full-Governance exception\nabove does not apply, the agent invokes `osgk governance.confirm-frame\nretrieve` at the beginning of the governed response.\nThe command returns a private packet-file descriptor; the agent reads that file\nand submission verifies its bytes, digest, manifest, and completion marker\nmechanically. The packet includes each applicable bounded canonical rule with\nits source identity. The agent interprets the newest owner message already\npresent in the conversation and submits one `retain`, `replace`, or `unresolved` decision for every frame\nsection. Retention requires a current applicability reason; replacement supplies\nthe complete section; relevant unresolved meaning stops consequential work. The\nagent places the returned text beginning\n`Governed Frame` before substantive response content. If permission is\nmaterially ambiguous, ask the owner rather than guessing. If the\nagent observes steering, new owner input, or contradictory consequential\nevidence during the response, it reconfirms the affected meaning before\nrelying on it. This duty does not claim automatic host-level newest-message\ndetection. Missing or unsupported temporary state returns to reconstruction or\nan explicit stop. Recover an accepted revision or replay the identical judgment\nafter an uncertain response; do not apply the judgment twice. Persisted state,\ncommand success, and rendered text never grant authority.\n\n### 1. Identify the message and apparent target\n\nIdentify the message's operative meaning, apparent target, and focus before\ncomparing it with an existing frame. The target remains provisional until\nrelevant evidence or the requested skill verifies it.\n\nInterpret input by what it asks for:\n\n- **Question:** asks for explanation, inspection, analysis, or status. It is\n  read-only unless the same message also contains clear Direction.\n- **Feedback:** supplies an observation, concern, suggestion, possible defect,\n  or alternative. It requests assessment and grants no mutation authority.\n- **Direction:** states a desired result, chosen option, correction, approval,\n  or requested action. It may authorize mutation only after materiality,\n  consequence, scope, permission, and safety checks cover the exact result.\n\nApproval, Decision, Phase request, Correction, and Sequence are Direction\nsubtypes. None bypasses qualification or grants authority beyond its exact\ntarget, result, and effects.\n\nBefore looking for or reconstructing a governed frame, the agent classifies\nany requested action as BUILD/CHANGE or OPERATE; the user need only state the\nrequested outcome. BUILD/CHANGE requires changing source,\narchitecture, governed behavior, defining configuration, specifications, agent\nor workflow definitions, governing operational policy, or deployment contract;\ncontinue through steps 2–7. OPERATE is ordinary use of an already accepted\nproject capability under its project-owned operational contract, even when it\nchanges project data or operational state, calls an API, sends an intended\nnotification, or produces output. OPERATE creates no Governance Kit frame,\nphase, or development mode. Stop this procedure and use the project's own\nauthority, safety, and external-effect rules. The classification grants no\npermission. If the operation cannot complete without changing its contract,\nreclassify it as BUILD/CHANGE before mutation.\n\nWhen a Question or Feedback proposes no action, do not force it into either\nclass. Continue read-only handling against the relevant governed frame when\none applies.\n\nFor example, “Could Package X simplify this?” is Feedback unless it clearly\ndirects adoption. “Replace the approved mechanism with Package X” is\nDirection, but its plan and delivery effects must be reconciled before\nmutation.\n\n### 2. Find the current visible frame\n\nStart with the conversation's latest complete declaration or footer. Use\ndurable records to verify or reconstruct its facts.\n\n- If no visible reliable frame exists, build one in step 3.\n- If the target or focus differs, reconstruct the frame around the new\n  apparent target before judging the request.\n- For the same unfinished phase, preserve that phase provisionally while\n  checking for a requalification trigger.\n- Otherwise, do not infer a phase from repository status or earlier unrelated\n  work.\n\n### 3. Preserve, reconstruct, or requalify the frame\n\nPreserve the frame only when its target, lifecycle position,\n[protected plan meaning](standards/review-and-response.md#key-terms),\nauthority, scope, risk, consequences, and checkpoint remain reliable.\n\nFully reconstruct or requalify it when:\n\n- no reliable frame exists;\n- the target or focus changes;\n- the lifecycle position or gate changes unexpectedly or outside the recorded\n  next action or authorized sequence;\n- protected approved-plan meaning may change;\n- authority, scope, risk, or consequences expand materially;\n- an outstanding decision is resolved or replaced without a previously\n  qualified exact option and return route; or\n- repository drift makes the trusted checkpoint unreliable.\n\nUse the sources in [Understand the governed frame](#understand-the-governed-frame).\nMark an unknown field as unknown; do not invent it. Read only enough to make\nthe frame reliable. The action-specific skill performs later exact checks.\n\nFor a related turn with no trigger, keep the verified field values. A related\nQuestion remains read-only in the current phase; related Feedback is assessed\nthere; related Direction still passes steps 4 through 7.\n\n### 4. Determine the mode and current lifecycle owner\n\nFor BUILD/CHANGE and related governed read-only handling, use one mode:\n\n- **Prompt-driven:** Work outside a formally entered or continued phase,\n  including questions, inspections, explanations, and small direct edits.\n- **Change-driven:** One qualified standalone OpenSpec change without an\n  approved roadmap relationship.\n- **Roadmap-driven:** Roadmap development or any qualified change durably\n  linked to an approved roadmap item.\n\nIdentify the workflow that owns the verified lifecycle position:\n\n- Multi-change objective or strategic correction: Roadmap Develop.\n- No plan or incomplete first plan: Change Initiate, including related input.\n- Complete pre-execution plan: Plan Review for independent assessment, Change\n  Update for correction, or Change Execute for approved delivery.\n- Active unfinished execution: Change Execute. Preserve related input there;\n  send plan-changing input to Plan Review Stage 2 for assessment, then route\n  an authorized correction through Change Update and back to Plan Review.\n  Resume only after the corrected plan is stable.\n- Completed execution awaiting review: Change Review; Change Execute only for\n  an exact authorized within-plan remediation.\n- Passing review with acceptance outstanding: Change Review.\n- Reviewed and explicitly accepted delivery: Change Complete.\n- Standalone documentation assessment or behavior-preserving update: Manage\n  Documentation. Active-change documentation stays with that lifecycle owner.\n- Work outside these governed positions: prompt-driven handling or the\n  separately qualified owner named by the applicable standard.\n\nThis map identifies a broad owner. It does not prove that a requested skill's\nexact prerequisites pass.\n\n### 5. Prequalify a requested skill\n\nRun this step when Direction requests a governed skill or lifecycle action,\nafter steps 1 through 4 produce a reliable frame. If the current reliable\nframe already records that skill as the exact next lifecycle action and its\nprojection below is unchanged, the route is already prequalified; invoke the\nskill for its full gate without repeating this contract. If the projection has\nchanged, requalify before invoking it.\n\nProject only these confirmed frame fields:\n\n- target;\n- lifecycle position or gate;\n- current phase;\n- mode;\n- apparent authority; and\n- trusted checkpoint.\n\nCompare that projection with the requested skill's broad purpose and lifecycle\nentry position in step 4. Current phase alone never decides compatibility.\n\nThe request is **clearly incompatible** only when the projection proves a\ncontradiction, for example:\n\n- the requested skill targets different work and the frame has not yet been\n  requalified around it;\n- the lifecycle position excludes the action, such as active unfinished\n  execution paired with Change Complete;\n- the mode conflicts with the target, such as Roadmap Develop for a bounded\n  implementation correction with no strategic effect;\n- invoking the skill would bypass the current lifecycle owner or a retained\n  gate; or\n- the trusted checkpoint proves that the request refers to a superseded\n  result and requalification has not resolved it.\n\nWhen a contradiction is proven, reject or redirect before invoking the skill\nand state the conflicting field and eligible owner or missing requalification.\nOtherwise, including when an exact fact remains unknown, invoke the skill as a\ncandidate for its full eligibility check. A complete pre-execution plan, for\nexample, may be broadly compatible with Change Execute before dependency or\noverlap checks.\n\nCoarse prequalification performs no independent discovery. The requested\nskill owns exact OpenSpec status, artifacts, prerequisites, paths, evidence\ndependencies, overlap, safety, approval, and eligibility. Candidacy enters no\nphase, proves no eligibility, approves nothing, and grants no mutation.\n\n### 6. Determine what authority permits\n\n[Protected meaning](standards/review-and-response.md#key-terms) is settled\nconsequential intent and constraints recovered from authoritative roadmaps,\nstable plans, accepted specifications, and recorded owner decisions or\naccepted dispositions. A finding remains advisory until accepted or\nincorporated, and delivery evidence does not silently redefine intent. A\nwithin-plan correction preserves protected meaning without an important new\neffect. The [review and response standard](standards/review-and-response.md#stage-2--assess-decide-and-route)\ndefines the complete impact-reconciliation method.\n\nApply these authority rules:\n\n- Approval covers only the qualified target, result, paths or areas, effects,\n  and sequence.\n- A skill defines procedure; it does not grant permission.\n- Question and Feedback never authorize mutation by themselves.\n- Direction authorizes only the smallest qualified result it clearly states.\n- Approval for an exact result covers required corrections within the listed\n  files or areas and directly related rules, including coherent planning\n  corrections and evidence invalidated by them.\n- Direct mutation is allowed only when the result is clear, it is a\n  within-plan correction, it adds no material consequence, the current\n  qualified phase owns the affected surface, current approval covers the exact\n  path and effect, and ordinary overlap and safety checks pass.\n- A possible change to settled consequential plan meaning triggers the shared\n  correction procedure before mutation.\n- Request a new owner decision when a correction creates another result,\n  expands beyond approved paths or directly related rules, importantly changes\n  behavior, architecture, permissions, risk, destructive or external effects,\n  or exposes another unresolved consequential choice.\n\nOne exact Direction may authorize a declared sequence across qualified\nplanning and delivery steps. Do not repeat the approval while no new material\nchoice, risk, effect, or scope appears and every retained gate passes.\n\n### 7. Declare the complete state before mutation\n\nAfter exact skill qualification and before state-changing work, emit this\ndeclaration. For a prompt-driven direct mutation, emit it after repository\ninstructions and applicable standards establish scope, permission, overlap,\nsafety, and evidence needs. Render it as the point-form list below, with every\nfield on its own line; do not collapse the fields into a prose paragraph.\n\n- **Phase:** `<current phase; None outside a formal phase>`\n- **Lifecycle position / gate:** `<current lifecycle position or gate>`\n- **Approval evidence:** `<exact owner instruction, approved artifact, or recorded approval>`\n- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`\n- **Change / roadmap:** `<selected change or roadmap item; None when none>`\n- **Approved scope:** `<authorized effects and exact paths or areas>`\n- **Checkpoint / commit:** `<trusted starting checkpoint and current status>`\n\nThis is the complete required declaration surface; preserve the frame's other\nvalues in the conversation and durable records. The declaration establishes or\nrequalifies the visible frame but does not enter a phase, approve work, qualify\na skill, or authorize mutation. Owner Direction and the qualifying workflow\nsupply those facts.\n\nUse exactly this point-form Markdown presentation: one bullet per field, bold\nlabels, the listed order, and one lifecycle-specific value per line. Do not\nreplace it with prose or a comma-separated summary. A declaration includes\n`Approved scope`; the final footer omits `Approved scope`, adds `Next\nrecommended action`, and keeps `Control returned because` as a separate line.\n\nLifecycle phases are `planning`, `update`, `execution`, `review`, and\n`completion`; Roadmap Develop reports `roadmap development`. Supporting\nactions may use `Phase: None`. Upstream Apply, Verify, Sync, Archive, Explore,\nand Update create no Governance Kit phase; embedded Change Update retains its\nparent phase.\n\n### 8. Perform the selected action\n\nFollow the selected skill and only its qualified scope:\n\n- [Roadmap Develop](../.agents/skills/osgk-roadmap-develop/SKILL.md)\n- [Change Initiate](../.agents/skills/osgk-change-initiate/SKILL.md)\n- [Plan Review](../.agents/skills/osgk-plan-review/SKILL.md)\n- [Change Update](../.agents/skills/osgk-change-update/SKILL.md)\n- [Change Execute](../.agents/skills/osgk-change-execute/SKILL.md)\n- [Change Review](../.agents/skills/osgk-change-review/SKILL.md)\n- [Change Complete](../.agents/skills/osgk-change-complete/SKILL.md)\n- [Manage Documentation](../.agents/skills/osgk-manage-documentation/SKILL.md)\n\nEvery selected skill reads root `AGENTS.md`. It reads this complete contract\nwhen the managed kernel requires it; otherwise it inherits the reliable frame\nand reads its task-specific artifacts, standards, and evidence. If exact skill\ninputs contradict an inherited field, stop frame reuse and return to\nrequalification before mutation.\n\nFor a qualified prompt-driven direct action, follow repository instructions\nand applicable standards, mutate only the declared scope, and retain\n`Phase: None`. Use Change Initiate for durable core, public, architectural,\nintegration, migration, or security outcomes and Roadmap Develop for\nmulti-change strategy. Prompt-driven work is not a planning bypass.\n\nApply linked standards when needed. Keep exact skill qualification, artifact\nmechanics, correction analysis, overlap, and checkpoint procedures with their\nowners.\n\n### 9. Continue or stop\n\nContinue while safe approved work remains. A task, routine checkpoint, or\nuncertainty resolvable by authorized inspection is not a stop.\n\nAn automatic mutation-to-review handoff is not a control-return point. After\nthe mutation owner creates its working commit and frozen scope packet, its\nmutation phase ends and the presiding agent immediately enters the owning\nreview's Preflight in the same turn. No additional owner invocation or prompt\nis required. The mutation workflow does not select Stage 1 mode, launch a\nreviewer, perform review, or certify the result; the owning review does that\nonly after its own gate passes.\n\nReturn control only when:\n\n- **Complete:** The whole authorized action is finished and no in-scope work\n  remains.\n- **Approval required:** One named owner permission or material decision is\n  the remaining condition.\n- **Blocked:** A concrete safety, access, external-state, or inseparable\n  overlap condition prevents progress and no safe in-scope action can resolve\n  it.\n\nDo not expand scope, switch lifecycle owners, begin an unapproved next action,\npush, publish, deploy, perform destructive recovery, or alter unrelated work.\nUse the [operations standard](standards/operations-and-handoffs.md) for\noverlap, explicit-path checkpoints, durable records, and detailed handoffs.\n\n### 10. Return control with the visible frame\n\n#### Handoff and final footer\n\nGive the detailed handoff required by the selected skill and Operations\nstandard. Then add one thematic break and this concise footer:\n\n- **Phase:** `<current phase; None outside a formal phase>`\n- **Lifecycle position / gate:** `<current lifecycle position or gate>`\n- **Approval evidence:** `<concise instruction or approval reference>`\n- **Mode:** `<prompt-driven | change-driven | roadmap-driven>`\n- **Change / roadmap:** `<selected target; None when none>`\n- **Branch:** `<exact current branch name | none (detached HEAD at <commit>) | not applicable outside Git>`\n- **Checkpoint / commit:** `<trusted checkpoint and remaining dirt>`\n- **Next recommended action:** `<one eligible next action; None when none>`\n\nThen add:\n\n`**Control returned because:** <Complete | Approval required | Blocked> — <concrete reason>.`\n\nThe sole presentation exception is a qualified governed-agent-first final\nresponse used wholly as an owner-operated external-agent handoff under\nOperations' shared external-advisory procedure. After Operations successfully\npublishes and verifies the exact outbound checkpoint, that final response\ncontains only the prescribed external-handoff heading, read-only authority\nstatement, brief handoff, and end marker. Transient progress updates may\nprecede it only when higher-priority runtime instructions require them. The\nfinal response contains no ordinary Governance footer, owner-only commentary,\nor instruction to extract part of the response. This changes presentation\nonly; it omits no qualification and grants no authority.\n\nOn the supported Codex-through-Paseo path, obtain fresh workspace observations,\nsupply the qualified frame and control-return disposition to the deterministic\nrenderer, and place its exact footer in the assistant response. CLI or TUI\ndisplay is not response-placement proof.\n\nThe footer omits `Approved scope`. Re-read the branch at control return and\nreport location only; it supplies neither authority nor checkpoint trust. Keep\neach value and the control-return reason to one concise line. The footer\nactivates no phase, qualifies no skill, approves nothing, and grants no mutation."
        },
        {
          "id": "governance.owner-overrides",
          "path": ".openspec-kit/GOVERNANCE.md",
          "anchor": "## Apply exact owner overrides",
          "endAnchor": "## Use shared standards",
          "applicability": "owner-override-triggered",
          "sha256": "ff0aefb0f444ab053678a3b4a0bfe53543b851e538be5cb3d868e91bf67d7694",
          "text": "## Apply exact owner overrides\n\nThe owner may waive a repository-required prerequisite for one named target\nand result. The instruction must name:\n\n- the target;\n- the requested result; and\n- the specific prerequisite to waive, or all remaining\n  repository-required prerequisites for that target and result.\n\nBefore acting, state each skipped prerequisite and risk. Record `waived`,\nnever `passed`, and do not request the same confirmation again.\n\nAn override cannot bypass platform, system, sandbox, or safety controls;\nauthorize another person or external system; expand the named target or\nresult; make a false statement true; fabricate evidence; or make a failed\noperation successful. Silence, status files, urgency, an ordinary skill\ninvocation, or “finish this” is not an override."
        },
        {
          "id": "governance.clear-communication",
          "path": ".openspec-kit/GOVERNANCE.md",
          "anchor": "## Clear communication",
          "endAnchor": "EOF",
          "applicability": "substantial-communication-triggered",
          "sha256": "3d56082a3836176edd9f2f10c0a17f9917e2658eecde8557a9a7a9d3306a8691",
          "text": "## Clear communication\n\n- Before presenting substantial or consequential communication—including\n  reasoning, reviews, recommendations, plans, handoffs, or Explore results,\n  invoke the [same-context rewrite](../.agents/skills/osgk-same-context-rewrite/SKILL.md)\n  over the specific passages the reader needs to understand the decision,\n  requested action, consequences, or explanation. It must make an actual rewrite\n  attempt in the producing conversation, then return the rewritten text and a\n  reconciliation of every target. Routine acknowledgements, progress updates,\n  tool narration, and tentative brainstorming are outside this trigger.\n- Remove background or repeated reasoning the reader does not need. Check every\n  specialist, technical, domain, project-specific, or internal governance\n  term: is it necessary, and will this audience understand it? If not, state\n  the concrete action, condition, consequence, or decision instead.\n- Do not simplify away important conditions, distinctions, responsibilities,\n  consequences, permissions, uncertainty, safety rules, authority boundaries,\n  or stops. If a rewrite might change any of them, do not apply it until the\n  normal confirmation or correction process allows the change.\n- Lead every consequential recommendation, decision, approval request, or\n  handoff with the practical result: what the owner can decide or do, what\n  would change, and the important consequence or boundary. Explain necessary\n  internal terms in ordinary language before relying on them.\n- Put required declarations, authorization summaries, evidence labels, and\n  lifecycle footers after the material explanation they support. Complete\n  metadata never substitutes for an understandable account of the decision.\n- Use familiar words, direct sentences, and short, scannable paragraphs or\n  lists. Omit context and routine narration that does not help someone act,\n  decide, or verify.\n\nEven when the communication appears clear and complete, make the bounded\nrewrite attempt and return its reconciliation. Do not create a worksheet,\nscore, log, hidden draft, controlled vocabulary, or fixed response format; the\nrewritten communication is the result.\n\nUse the [documentation writing rules](standards/documentation.md#documentation-requirements)\nfor durable instructions and human guidance."
        }
      ]
    },
    {
      "id": "submission",
      "value": {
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
            "sha256": "4a25b35455983c1ee56c86d00f4b29a956b2e43518045b6bfa87ce61cfca4a37"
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
    }
  ],
  "contextDigest": "3d9573238ba6d82966452b6a716019330409e3fd4258a7e2e6ed9da9f9abad03",
  "complete": true,
  "completionMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE"
}
OSGK_CONFIRM_FRAME_PACKET_COMPLETE

```

## 5. Exact submitted judgment

Command:

```sh
./osgk governance.confirm-frame submit --change confirm-governed-frame --expected-revision 0 --judgment <REDACTED_PRIVATE_VALUE>
```

```json
{
  "classification": "build-change",
  "packet": {
    "action": "governance.confirm-frame",
    "packet": "3b79ee2c229fc98f9a495c02c763ca4f2110bd58b22daca2e02e0abf068e3f15",
    "path": "<REDACTED_PRIVATE_VALUE>",
    "bytes": 51852,
    "sha256": "3b79ee2c229fc98f9a495c02c763ca4f2110bd58b22daca2e02e0abf068e3f15",
    "manifest": [
      "procedure",
      "action",
      "prior-record",
      "observations",
      "canonical-rules",
      "submission"
    ],
    "expectedMarker": "OSGK_CONFIRM_FRAME_PACKET_COMPLETE"
  },
  "sections": [
    {
      "section": "target",
      "decision": "replace",
      "value": {
        "identity": "confirm-governed-frame",
        "roadmap": "roadmaps/cli-agent-actions#item-1"
      }
    },
    {
      "section": "currentAction",
      "decision": "replace",
      "value": {
        "status": "active",
        "id": "change-execute"
      }
    },
    {
      "section": "authority",
      "decision": "replace",
      "value": {
        "authorizedEffect": "bounded-mutation",
        "scope": [
          "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
        ],
        "authorizedSequence": [
          {
            "action": "change-review",
            "retainedGate": true
          }
        ],
        "provenance": [
          "owner direction: Excute",
          "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
        ]
      }
    }
  ],
  "outcome": "requalified",
  "sourceRevision": 0,
  "contextDigest": "3d9573238ba6d82966452b6a716019330409e3fd4258a7e2e6ed9da9f9abad03",
  "rationale": "Diagnostic qualification of the final frame contract under direct Governance supervision; the candidate result supplies no authority.",
  "compatibility": {
    "lifecycleGate": "stable reviewed plan under execution",
    "phase": "execution",
    "mode": "roadmap-driven",
    "approvedScope": "Tasks 18.1-18.8",
    "trustedCheckpoint": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
    "authorizedSequence": [
      {
        "action": "change-review",
        "retainedGate": true
      }
    ]
  },
  "sessionStatus": {
    "outstandingDecisions": [],
    "blockers": [],
    "recommendedNextAction": "change-review confirm-governed-frame",
    "controlReturnReason": "execution continues"
  },
  "contradictions": []
}
```

## 6. Complete accepted result and rendered header

**Generated:** The submission accepted revision 1. This is the complete privacy-safe result object:

```json
{
  "acceptedRevision": 1,
  "recovery": "Retrieve accepted revision 1 from <REDACTED_PRIVATE_VALUE>; do not apply the judgment again.",
  "schema": "osgk-frame-confirmation-submission/v1",
  "update": {
    "status": "updated",
    "revision": 1,
    "path": "<REDACTED_PRIVATE_VALUE>"
  },
  "record": {
    "schema": "osgk-governed-frame-record/v1",
    "revision": 1,
    "binding": {
      "user": "1001",
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "codexThread": "<REDACTED_PRIVATE_VALUE>",
      "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
    },
    "frame": {
      "schema": "osgk-governed-frame/v2",
      "target": {
        "identity": "confirm-governed-frame",
        "roadmap": "roadmaps/cli-agent-actions#item-1"
      },
      "currentAction": {
        "status": "active",
        "id": "change-execute"
      },
      "authority": {
        "authorizedEffect": "bounded-mutation",
        "scope": [
          "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
        ],
        "authorizedSequence": [
          {
            "action": "change-review",
            "retainedGate": true
          }
        ],
        "provenance": [
          "owner direction: Excute",
          "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
        ]
      }
    },
    "compatibility": {
      "lifecycleGate": "stable reviewed plan under execution",
      "phase": "execution",
      "mode": "roadmap-driven",
      "approvedScope": "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records",
      "trustedCheckpoint": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
      "authorizedSequence": [
        {
          "action": "change-review",
          "retainedGate": true
        }
      ]
    },
    "observations": [
      {
        "schema": "osgk-observation/v1",
        "definition": "repository.identity",
        "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "supplier": "git",
        "source": "git rev-parse --show-toplevel",
        "limitation": "Identifies a repository; it does not establish authority or readiness.",
        "freshness": "session-binding",
        "failure": "unknown",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.195Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "worktree.identity",
        "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "supplier": "git",
        "source": "realpath(repository root)",
        "limitation": "Identifies the canonical worktree only.",
        "freshness": "session-binding",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.branch",
        "value": "change/confirm-governed-frame",
        "supplier": "git",
        "source": "git branch --show-current",
        "limitation": "Branch identity does not activate a phase.",
        "freshness": "every-confirmation",
        "failure": "unknown",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.head",
        "value": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
        "supplier": "git",
        "source": "git rev-parse HEAD",
        "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.changes",
        "value": [
          " M .agents/skills/osgk-change-complete/SKILL.md",
          " M .agents/skills/osgk-change-execute/SKILL.md",
          " M .agents/skills/osgk-change-initiate/SKILL.md",
          " M .agents/skills/osgk-change-review/SKILL.md",
          " M .agents/skills/osgk-change-update/SKILL.md",
          " M .openspec-kit/GOVERNANCE.md",
          " M .openspec-kit/bin/governance-confirm-frame.mjs",
          " M .openspec-kit/bin/osgk.mjs",
          " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
          " M .openspec-kit/config/agent-actions/schemas/authority.schema.json",
          " M .openspec-kit/config/agent-actions/schemas/governed-frame.schema.json",
          " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
          " D .openspec-kit/config/agent-actions/schemas/relationship.schema.json",
          " D .openspec-kit/config/agent-actions/schemas/validity.schema.json",
          " M .openspec-kit/docs/agent-action-runtime.md",
          " M .openspec-kit/lib/agent-action-runtime/action.mjs",
          " D .openspec-kit/lib/agent-action-runtime/config.mjs",
          " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
          " M .openspec-kit/lib/agent-action-runtime/facts.mjs",
          " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
          " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
          " M .openspec-kit/lib/agent-action-runtime/render.mjs",
          " M .openspec-kit/lib/agent-action-runtime/snapshot.mjs",
          " M .openspec-kit/lib/governance-qualification/suppliers.mjs",
          " M .openspec-kit/templates/agents-block.md",
          " D .osgk/config.yaml",
          " M .osgk/governed-frame.yaml",
          " M AGENTS.md",
          " M tests/agent-action-runtime.test.mjs",
          " M tests/documentation-target-review.test.mjs"
        ],
        "supplier": "git",
        "source": "git status --porcelain=v1 --untracked-files=all",
        "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "runtime.codex-paseo",
        "value": {
          "status": "supported",
          "codexThread": "<REDACTED_PRIVATE_VALUE>",
          "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
        },
        "supplier": "environment",
        "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
        "limitation": "Environment bindings identify only the supported development adapter.",
        "freshness": "every-confirmation",
        "failure": "unsupported",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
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
          "codexThread": "<REDACTED_PRIVATE_VALUE>",
          "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
        },
        "supplier": "caller",
        "source": "current user, repository, worktree, Codex thread, Paseo agent",
        "limitation": "A matching binding permits lookup, not inheritance or authority.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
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
          "value": "contributionRecords:\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/proposal.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/design.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/tasks.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/agent-action-runtime/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governance-action-qualification/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governed-work/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/plan-review.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/lib/agent-action-runtime/facts.mjs\"\n  - action: \"change-execute\"\n    path: \"tests/agent-action-runtime.test.mjs\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/docs/agent-action-runtime.md\"\n  - action: \"change-execute\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-review\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\nframe:\n  authority:\n    permission: \"exact-correction\"\n    provenance:\n      - \"owner final simplification handoff at 757d58f4\"\n      - \"owner instruction: proceed\"\n      - \"Change Review Stage 2 exact correction packet\"\n      - \"trusted full-Governance review; candidate diagnostic supplied no authority\"\n      - \"presiding Plan Review accepted external Stage 1 findings at cc91d32f\"\n      - \"bounded Plan Review restored omitted accepted scenarios after 84c64abe\"\n    scope:\n      - \"existing confirm-governed-frame planning artifacts and lifecycle records\"\n    sequence: []\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  relationships:\n    - identity: \"roadmaps/cli-agent-actions#item-1\"\n      kind: \"roadmap\"\n      status: \"qualified\"\n    - kind: \"other\"\n      status: \"absent\"\n    - kind: \"unknown\"\n      status: \"unknown\"\n  schema: \"osgk-governed-frame/v1\"\n  target: \"confirm-governed-frame\"\n  validity:\n    dependencies:\n      - kind: \"reviewed-delivery\"\n        value: \"757d58f4e2616245985932f8e408e4ebf1006e03\"\n      - kind: \"reviewed-plan\"\n        value: \"9d8622257d3d9cca22cfad4109faf29bdffe2cd4\"\n      - kind: \"governance-safety\"\n        value: \"full-governance\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
        },
        "supplier": "git",
        "source": "git show observed HEAD root governed-frame snapshot",
        "limitation": "File presence associates committed content only; it authenticates no governed event.",
        "freshness": "head-bound",
        "failure": "qualified-absence",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec compatibility preflight",
        "limitation": "Runtime identity does not establish plan quality.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.335Z",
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec Doctor",
        "limitation": "Health does not establish readiness.",
        "freshness": "invocation",
        "failure": "blocker",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec schema diagnostics",
        "limitation": "Schema identity does not establish plan quality.",
        "freshness": "invocation",
        "failure": "conflict",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "openspec",
        "source": "Status and Apply Instructions",
        "limitation": "Identity agreement grants no authority.",
        "freshness": "invocation",
        "failure": "conflict",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "openspec-status",
        "source": "Status artifact inventory",
        "limitation": "Artifact presence is structural only.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
        "dependencies": {
          "change": "confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "plan.progress",
        "value": {
          "total": 106,
          "complete": 98,
          "remaining": 8,
          "state": "ready"
        },
        "supplier": "openspec-apply",
        "source": "Apply task progress",
        "limitation": "Task state is not proof review or acceptance.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
        "dependencies": {
          "change": "confirm-governed-frame"
        }
      }
    ],
    "semanticResult": {
      "schema": "osgk-frame-confirmation-result/v1",
      "outcome": "requalified",
      "source": "agent-judgment",
      "sourceRevision": 0,
      "contextDigest": "3d9573238ba6d82966452b6a716019330409e3fd4258a7e2e6ed9da9f9abad03",
      "resultingFrame": {
        "schema": "osgk-governed-frame/v2",
        "target": {
          "identity": "confirm-governed-frame",
          "roadmap": "roadmaps/cli-agent-actions#item-1"
        },
        "currentAction": {
          "status": "active",
          "id": "change-execute"
        },
        "authority": {
          "authorizedEffect": "bounded-mutation",
          "scope": [
            "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
          ],
          "authorizedSequence": [
            {
              "action": "change-review",
              "retainedGate": true
            }
          ],
          "provenance": [
            "owner direction: Excute",
            "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
          ]
        }
      },
      "contradictions": []
    },
    "sessionStatus": {
      "outstandingDecisions": [],
      "blockers": [],
      "recommendedNextAction": "change-review confirm-governed-frame",
      "controlReturnReason": "execution continues"
    }
  },
  "rendered": "Governed Frame\n- **Confirmation result:** requalified; agent-judgment revision 0\n- **Target:** confirm-governed-frame (roadmaps/cli-agent-actions#item-1)\n- **Current action:** change-execute (active)\n- **Authority:** bounded-mutation; scope entries: 1\n- **Authorized sequence:** change-review [retainedGate=true]\n- **Observed workspace:** change/confirm-governed-frame at 0ed38de95a834bad121b5517ef9eed3e7ad3438e; dirt 30"
}
```

Exact rendered header:

```text
Governed Frame
- **Confirmation result:** requalified; agent-judgment revision 0
- **Target:** confirm-governed-frame (roadmaps/cli-agent-actions#item-1)
- **Current action:** change-execute (active)
- **Authority:** bounded-mutation; scope entries: 1
- **Authorized sequence:** change-review [retainedGate=true]
- **Observed workspace:** change/confirm-governed-frame at 0ed38de95a834bad121b5517ef9eed3e7ad3438e; dirt 30
```

- **Client-observed:** The supported client displayed that complete header in the tool exchange before the assistant's substantive execution update.
- **Diagnostic:** Placement demonstrates client rendering only. It does not establish authority or Human Acceptance.

## 7. Transitional snapshot and committed blob

Exact snapshot content:

```yaml
frame:
  authority:
    authorizedEffect: "bounded-mutation"
    authorizedSequence:
      - action: "change-review"
        retainedGate: true
    provenance:
      - "owner direction: Excute"
      - "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
    scope:
      - "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
  currentAction:
    id: "change-execute"
    status: "active"
  schema: "osgk-governed-frame/v2"
  target:
    identity: "confirm-governed-frame"
    roadmap: "roadmaps/cli-agent-actions#item-1"
schema: "osgk-governed-frame-snapshot/v1"
```

Commands and outputs:

```text
$ git hash-object .osgk/governed-frame.yaml
cdaeb974d4eae15fc0062dad2cc275cf5284f071
$ git ls-tree 44fc2c819db8fef517b4a4f4925c198042450489 .osgk/governed-frame.yaml
100644 blob cdaeb974d4eae15fc0062dad2cc275cf5284f071	.osgk/governed-frame.yaml
```

- **Diagnostic:** The working bytes and the committed tree both resolve to blob `cdaeb974d4eae15fc0062dad2cc275cf5284f071`. This associates the transitional projection with the delivery checkpoint; it does not authenticate a governed event.

## 8. Exact retry, recovery, and mismatch results

Repeating the identical submission at predecessor revision 0 returned:

```json
{
  "acceptedRevision": 1,
  "historical": true,
  "presentReliance": "Fresh qualification required.",
  "recovery": "Retrieve accepted revision 1 from <REDACTED_PRIVATE_VALUE>; do not apply the judgment again.",
  "schema": "osgk-frame-confirmation-submission/v1",
  "update": {
    "status": "exact-retry",
    "revision": 1,
    "path": "<REDACTED_PRIVATE_VALUE>"
  },
  "record": {
    "schema": "osgk-governed-frame-record/v1",
    "revision": 1,
    "binding": {
      "user": "1001",
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "codexThread": "<REDACTED_PRIVATE_VALUE>",
      "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
    },
    "frame": {
      "schema": "osgk-governed-frame/v2",
      "target": {
        "identity": "confirm-governed-frame",
        "roadmap": "roadmaps/cli-agent-actions#item-1"
      },
      "currentAction": {
        "status": "active",
        "id": "change-execute"
      },
      "authority": {
        "authorizedEffect": "bounded-mutation",
        "scope": [
          "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
        ],
        "authorizedSequence": [
          {
            "action": "change-review",
            "retainedGate": true
          }
        ],
        "provenance": [
          "owner direction: Excute",
          "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
        ]
      }
    },
    "compatibility": {
      "lifecycleGate": "stable reviewed plan under execution",
      "phase": "execution",
      "mode": "roadmap-driven",
      "approvedScope": "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records",
      "trustedCheckpoint": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
      "authorizedSequence": [
        {
          "action": "change-review",
          "retainedGate": true
        }
      ]
    },
    "observations": [
      {
        "schema": "osgk-observation/v1",
        "definition": "repository.identity",
        "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "supplier": "git",
        "source": "git rev-parse --show-toplevel",
        "limitation": "Identifies a repository; it does not establish authority or readiness.",
        "freshness": "session-binding",
        "failure": "unknown",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.195Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "worktree.identity",
        "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "supplier": "git",
        "source": "realpath(repository root)",
        "limitation": "Identifies the canonical worktree only.",
        "freshness": "session-binding",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.branch",
        "value": "change/confirm-governed-frame",
        "supplier": "git",
        "source": "git branch --show-current",
        "limitation": "Branch identity does not activate a phase.",
        "freshness": "every-confirmation",
        "failure": "unknown",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.head",
        "value": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
        "supplier": "git",
        "source": "git rev-parse HEAD",
        "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.changes",
        "value": [
          " M .agents/skills/osgk-change-complete/SKILL.md",
          " M .agents/skills/osgk-change-execute/SKILL.md",
          " M .agents/skills/osgk-change-initiate/SKILL.md",
          " M .agents/skills/osgk-change-review/SKILL.md",
          " M .agents/skills/osgk-change-update/SKILL.md",
          " M .openspec-kit/GOVERNANCE.md",
          " M .openspec-kit/bin/governance-confirm-frame.mjs",
          " M .openspec-kit/bin/osgk.mjs",
          " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
          " M .openspec-kit/config/agent-actions/schemas/authority.schema.json",
          " M .openspec-kit/config/agent-actions/schemas/governed-frame.schema.json",
          " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
          " D .openspec-kit/config/agent-actions/schemas/relationship.schema.json",
          " D .openspec-kit/config/agent-actions/schemas/validity.schema.json",
          " M .openspec-kit/docs/agent-action-runtime.md",
          " M .openspec-kit/lib/agent-action-runtime/action.mjs",
          " D .openspec-kit/lib/agent-action-runtime/config.mjs",
          " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
          " M .openspec-kit/lib/agent-action-runtime/facts.mjs",
          " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
          " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
          " M .openspec-kit/lib/agent-action-runtime/render.mjs",
          " M .openspec-kit/lib/agent-action-runtime/snapshot.mjs",
          " M .openspec-kit/lib/governance-qualification/suppliers.mjs",
          " M .openspec-kit/templates/agents-block.md",
          " D .osgk/config.yaml",
          " M .osgk/governed-frame.yaml",
          " M AGENTS.md",
          " M tests/agent-action-runtime.test.mjs",
          " M tests/documentation-target-review.test.mjs"
        ],
        "supplier": "git",
        "source": "git status --porcelain=v1 --untracked-files=all",
        "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "runtime.codex-paseo",
        "value": {
          "status": "supported",
          "codexThread": "<REDACTED_PRIVATE_VALUE>",
          "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
        },
        "supplier": "environment",
        "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
        "limitation": "Environment bindings identify only the supported development adapter.",
        "freshness": "every-confirmation",
        "failure": "unsupported",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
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
          "codexThread": "<REDACTED_PRIVATE_VALUE>",
          "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
        },
        "supplier": "caller",
        "source": "current user, repository, worktree, Codex thread, Paseo agent",
        "limitation": "A matching binding permits lookup, not inheritance or authority.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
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
          "value": "contributionRecords:\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/proposal.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/design.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/tasks.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/agent-action-runtime/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governance-action-qualification/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governed-work/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/plan-review.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/lib/agent-action-runtime/facts.mjs\"\n  - action: \"change-execute\"\n    path: \"tests/agent-action-runtime.test.mjs\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/docs/agent-action-runtime.md\"\n  - action: \"change-execute\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-review\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\nframe:\n  authority:\n    permission: \"exact-correction\"\n    provenance:\n      - \"owner final simplification handoff at 757d58f4\"\n      - \"owner instruction: proceed\"\n      - \"Change Review Stage 2 exact correction packet\"\n      - \"trusted full-Governance review; candidate diagnostic supplied no authority\"\n      - \"presiding Plan Review accepted external Stage 1 findings at cc91d32f\"\n      - \"bounded Plan Review restored omitted accepted scenarios after 84c64abe\"\n    scope:\n      - \"existing confirm-governed-frame planning artifacts and lifecycle records\"\n    sequence: []\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  relationships:\n    - identity: \"roadmaps/cli-agent-actions#item-1\"\n      kind: \"roadmap\"\n      status: \"qualified\"\n    - kind: \"other\"\n      status: \"absent\"\n    - kind: \"unknown\"\n      status: \"unknown\"\n  schema: \"osgk-governed-frame/v1\"\n  target: \"confirm-governed-frame\"\n  validity:\n    dependencies:\n      - kind: \"reviewed-delivery\"\n        value: \"757d58f4e2616245985932f8e408e4ebf1006e03\"\n      - kind: \"reviewed-plan\"\n        value: \"9d8622257d3d9cca22cfad4109faf29bdffe2cd4\"\n      - kind: \"governance-safety\"\n        value: \"full-governance\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
        },
        "supplier": "git",
        "source": "git show observed HEAD root governed-frame snapshot",
        "limitation": "File presence associates committed content only; it authenticates no governed event.",
        "freshness": "head-bound",
        "failure": "qualified-absence",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec compatibility preflight",
        "limitation": "Runtime identity does not establish plan quality.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.335Z",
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec Doctor",
        "limitation": "Health does not establish readiness.",
        "freshness": "invocation",
        "failure": "blocker",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec schema diagnostics",
        "limitation": "Schema identity does not establish plan quality.",
        "freshness": "invocation",
        "failure": "conflict",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "openspec",
        "source": "Status and Apply Instructions",
        "limitation": "Identity agreement grants no authority.",
        "freshness": "invocation",
        "failure": "conflict",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "openspec-status",
        "source": "Status artifact inventory",
        "limitation": "Artifact presence is structural only.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
        "dependencies": {
          "change": "confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "plan.progress",
        "value": {
          "total": 106,
          "complete": 98,
          "remaining": 8,
          "state": "ready"
        },
        "supplier": "openspec-apply",
        "source": "Apply task progress",
        "limitation": "Task state is not proof review or acceptance.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
        "dependencies": {
          "change": "confirm-governed-frame"
        }
      }
    ],
    "semanticResult": {
      "schema": "osgk-frame-confirmation-result/v1",
      "outcome": "requalified",
      "source": "agent-judgment",
      "sourceRevision": 0,
      "contextDigest": "3d9573238ba6d82966452b6a716019330409e3fd4258a7e2e6ed9da9f9abad03",
      "resultingFrame": {
        "schema": "osgk-governed-frame/v2",
        "target": {
          "identity": "confirm-governed-frame",
          "roadmap": "roadmaps/cli-agent-actions#item-1"
        },
        "currentAction": {
          "status": "active",
          "id": "change-execute"
        },
        "authority": {
          "authorizedEffect": "bounded-mutation",
          "scope": [
            "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
          ],
          "authorizedSequence": [
            {
              "action": "change-review",
              "retainedGate": true
            }
          ],
          "provenance": [
            "owner direction: Excute",
            "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
          ]
        }
      },
      "contradictions": []
    },
    "sessionStatus": {
      "outstandingDecisions": [],
      "blockers": [],
      "recommendedNextAction": "change-review confirm-governed-frame",
      "controlReturnReason": "execution continues"
    }
  },
  "renderedHistorical": "Governed Frame\n- **Confirmation result:** requalified; agent-judgment revision 0\n- **Target:** confirm-governed-frame (roadmaps/cli-agent-actions#item-1)\n- **Current action:** change-execute (active)\n- **Authority:** bounded-mutation; scope entries: 1\n- **Authorized sequence:** change-review [retainedGate=true]\n- **Observed workspace:** change/confirm-governed-frame at 0ed38de95a834bad121b5517ef9eed3e7ad3438e; dirt 30"
}
```

Recovery command:

```sh
./osgk governance.confirm-frame recover --change confirm-governed-frame --revision 1
```

Complete privacy-safe recovery result:

```json
{
  "acceptedRevision": 1,
  "historical": true,
  "presentReliance": "Fresh qualification required.",
  "record": {
    "schema": "osgk-governed-frame-record/v1",
    "revision": 1,
    "binding": {
      "user": "1001",
      "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "codexThread": "<REDACTED_PRIVATE_VALUE>",
      "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
    },
    "frame": {
      "schema": "osgk-governed-frame/v2",
      "target": {
        "identity": "confirm-governed-frame",
        "roadmap": "roadmaps/cli-agent-actions#item-1"
      },
      "currentAction": {
        "status": "active",
        "id": "change-execute"
      },
      "authority": {
        "authorizedEffect": "bounded-mutation",
        "scope": [
          "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
        ],
        "authorizedSequence": [
          {
            "action": "change-review",
            "retainedGate": true
          }
        ],
        "provenance": [
          "owner direction: Excute",
          "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
        ]
      }
    },
    "compatibility": {
      "lifecycleGate": "stable reviewed plan under execution",
      "phase": "execution",
      "mode": "roadmap-driven",
      "approvedScope": "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records",
      "trustedCheckpoint": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
      "authorizedSequence": [
        {
          "action": "change-review",
          "retainedGate": true
        }
      ]
    },
    "observations": [
      {
        "schema": "osgk-observation/v1",
        "definition": "repository.identity",
        "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "supplier": "git",
        "source": "git rev-parse --show-toplevel",
        "limitation": "Identifies a repository; it does not establish authority or readiness.",
        "freshness": "session-binding",
        "failure": "unknown",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.195Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "worktree.identity",
        "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "supplier": "git",
        "source": "realpath(repository root)",
        "limitation": "Identifies the canonical worktree only.",
        "freshness": "session-binding",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.branch",
        "value": "change/confirm-governed-frame",
        "supplier": "git",
        "source": "git branch --show-current",
        "limitation": "Branch identity does not activate a phase.",
        "freshness": "every-confirmation",
        "failure": "unknown",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.head",
        "value": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
        "supplier": "git",
        "source": "git rev-parse HEAD",
        "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "git.changes",
        "value": [
          " M .agents/skills/osgk-change-complete/SKILL.md",
          " M .agents/skills/osgk-change-execute/SKILL.md",
          " M .agents/skills/osgk-change-initiate/SKILL.md",
          " M .agents/skills/osgk-change-review/SKILL.md",
          " M .agents/skills/osgk-change-update/SKILL.md",
          " M .openspec-kit/GOVERNANCE.md",
          " M .openspec-kit/bin/governance-confirm-frame.mjs",
          " M .openspec-kit/bin/osgk.mjs",
          " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
          " M .openspec-kit/config/agent-actions/schemas/authority.schema.json",
          " M .openspec-kit/config/agent-actions/schemas/governed-frame.schema.json",
          " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
          " D .openspec-kit/config/agent-actions/schemas/relationship.schema.json",
          " D .openspec-kit/config/agent-actions/schemas/validity.schema.json",
          " M .openspec-kit/docs/agent-action-runtime.md",
          " M .openspec-kit/lib/agent-action-runtime/action.mjs",
          " D .openspec-kit/lib/agent-action-runtime/config.mjs",
          " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
          " M .openspec-kit/lib/agent-action-runtime/facts.mjs",
          " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
          " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
          " M .openspec-kit/lib/agent-action-runtime/render.mjs",
          " M .openspec-kit/lib/agent-action-runtime/snapshot.mjs",
          " M .openspec-kit/lib/governance-qualification/suppliers.mjs",
          " M .openspec-kit/templates/agents-block.md",
          " D .osgk/config.yaml",
          " M .osgk/governed-frame.yaml",
          " M AGENTS.md",
          " M tests/agent-action-runtime.test.mjs",
          " M tests/documentation-target-review.test.mjs"
        ],
        "supplier": "git",
        "source": "git status --porcelain=v1 --untracked-files=all",
        "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "runtime.codex-paseo",
        "value": {
          "status": "supported",
          "codexThread": "<REDACTED_PRIVATE_VALUE>",
          "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
        },
        "supplier": "environment",
        "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
        "limitation": "Environment bindings identify only the supported development adapter.",
        "freshness": "every-confirmation",
        "failure": "unsupported",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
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
          "codexThread": "<REDACTED_PRIVATE_VALUE>",
          "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
        },
        "supplier": "caller",
        "source": "current user, repository, worktree, Codex thread, Paseo agent",
        "limitation": "A matching binding permits lookup, not inheritance or authority.",
        "freshness": "every-confirmation",
        "failure": "blocker",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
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
          "value": "contributionRecords:\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/proposal.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/design.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/tasks.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/agent-action-runtime/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governance-action-qualification/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governed-work/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/plan-review.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/lib/agent-action-runtime/facts.mjs\"\n  - action: \"change-execute\"\n    path: \"tests/agent-action-runtime.test.mjs\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/docs/agent-action-runtime.md\"\n  - action: \"change-execute\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-review\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\nframe:\n  authority:\n    permission: \"exact-correction\"\n    provenance:\n      - \"owner final simplification handoff at 757d58f4\"\n      - \"owner instruction: proceed\"\n      - \"Change Review Stage 2 exact correction packet\"\n      - \"trusted full-Governance review; candidate diagnostic supplied no authority\"\n      - \"presiding Plan Review accepted external Stage 1 findings at cc91d32f\"\n      - \"bounded Plan Review restored omitted accepted scenarios after 84c64abe\"\n    scope:\n      - \"existing confirm-governed-frame planning artifacts and lifecycle records\"\n    sequence: []\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  relationships:\n    - identity: \"roadmaps/cli-agent-actions#item-1\"\n      kind: \"roadmap\"\n      status: \"qualified\"\n    - kind: \"other\"\n      status: \"absent\"\n    - kind: \"unknown\"\n      status: \"unknown\"\n  schema: \"osgk-governed-frame/v1\"\n  target: \"confirm-governed-frame\"\n  validity:\n    dependencies:\n      - kind: \"reviewed-delivery\"\n        value: \"757d58f4e2616245985932f8e408e4ebf1006e03\"\n      - kind: \"reviewed-plan\"\n        value: \"9d8622257d3d9cca22cfad4109faf29bdffe2cd4\"\n      - kind: \"governance-safety\"\n        value: \"full-governance\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
        },
        "supplier": "git",
        "source": "git show observed HEAD root governed-frame snapshot",
        "limitation": "File presence associates committed content only; it authenticates no governed event.",
        "freshness": "head-bound",
        "failure": "qualified-absence",
        "applicability": "always",
        "observedAt": "2026-09-16T01:08:09.196Z",
        "dependencies": {
          "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
          "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec compatibility preflight",
        "limitation": "Runtime identity does not establish plan quality.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.335Z",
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec Doctor",
        "limitation": "Health does not establish readiness.",
        "freshness": "invocation",
        "failure": "blocker",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "osgk-preflight",
        "source": "OpenSpec schema diagnostics",
        "limitation": "Schema identity does not establish plan quality.",
        "freshness": "invocation",
        "failure": "conflict",
        "applicability": "openspec-target",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "openspec",
        "source": "Status and Apply Instructions",
        "limitation": "Identity agreement grants no authority.",
        "freshness": "invocation",
        "failure": "conflict",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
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
        "supplier": "openspec-status",
        "source": "Status artifact inventory",
        "limitation": "Artifact presence is structural only.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
        "dependencies": {
          "change": "confirm-governed-frame"
        }
      },
      {
        "schema": "osgk-observation/v1",
        "definition": "plan.progress",
        "value": {
          "total": 106,
          "complete": 98,
          "remaining": 8,
          "state": "ready"
        },
        "supplier": "openspec-apply",
        "source": "Apply task progress",
        "limitation": "Task state is not proof review or acceptance.",
        "freshness": "invocation",
        "failure": "unknown",
        "applicability": "openspec-change",
        "observedAt": "2026-09-16T01:08:18.336Z",
        "dependencies": {
          "change": "confirm-governed-frame"
        }
      }
    ],
    "semanticResult": {
      "schema": "osgk-frame-confirmation-result/v1",
      "outcome": "requalified",
      "source": "agent-judgment",
      "sourceRevision": 0,
      "contextDigest": "3d9573238ba6d82966452b6a716019330409e3fd4258a7e2e6ed9da9f9abad03",
      "resultingFrame": {
        "schema": "osgk-governed-frame/v2",
        "target": {
          "identity": "confirm-governed-frame",
          "roadmap": "roadmaps/cli-agent-actions#item-1"
        },
        "currentAction": {
          "status": "active",
          "id": "change-execute"
        },
        "authority": {
          "authorizedEffect": "bounded-mutation",
          "scope": [
            "Tasks 18.1-18.8 implementation, documentation, evidence, validation, and checkpoint records"
          ],
          "authorizedSequence": [
            {
              "action": "change-review",
              "retainedGate": true
            }
          ],
          "provenance": [
            "owner direction: Excute",
            "reviewed plan checkpoint 0ed38de95a834bad121b5517ef9eed3e7ad3438e"
          ]
        }
      },
      "contradictions": []
    },
    "sessionStatus": {
      "outstandingDecisions": [],
      "blockers": [],
      "recommendedNextAction": "change-review confirm-governed-frame",
      "controlReturnReason": "execution continues"
    }
  },
  "renderedHistorical": "Governed Frame\n- **Confirmation result:** requalified; agent-judgment revision 0\n- **Target:** confirm-governed-frame (roadmaps/cli-agent-actions#item-1)\n- **Current action:** change-execute (active)\n- **Authority:** bounded-mutation; scope entries: 1\n- **Authorized sequence:** change-review [retainedGate=true]\n- **Observed workspace:** change/confirm-governed-frame at 0ed38de95a834bad121b5517ef9eed3e7ad3438e; dirt 30",
  "currentObservations": [
    {
      "schema": "osgk-observation/v1",
      "definition": "repository.identity",
      "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "supplier": "git",
      "source": "git rev-parse --show-toplevel",
      "limitation": "Identifies a repository; it does not establish authority or readiness.",
      "freshness": "session-binding",
      "failure": "unknown",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.195Z",
      "dependencies": {
        "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "worktree.identity",
      "value": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
      "supplier": "git",
      "source": "realpath(repository root)",
      "limitation": "Identifies the canonical worktree only.",
      "freshness": "session-binding",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.196Z",
      "dependencies": {
        "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "git.branch",
      "value": "change/confirm-governed-frame",
      "supplier": "git",
      "source": "git branch --show-current",
      "limitation": "Branch identity does not activate a phase.",
      "freshness": "every-confirmation",
      "failure": "unknown",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.196Z",
      "dependencies": {
        "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "git.head",
      "value": "0ed38de95a834bad121b5517ef9eed3e7ad3438e",
      "supplier": "git",
      "source": "git rev-parse HEAD",
      "limitation": "Observed HEAD is distinct from the trusted checkpoint.",
      "freshness": "every-confirmation",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.196Z",
      "dependencies": {
        "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "git.changes",
      "value": [
        " M .agents/skills/osgk-change-complete/SKILL.md",
        " M .agents/skills/osgk-change-execute/SKILL.md",
        " M .agents/skills/osgk-change-initiate/SKILL.md",
        " M .agents/skills/osgk-change-review/SKILL.md",
        " M .agents/skills/osgk-change-update/SKILL.md",
        " M .openspec-kit/GOVERNANCE.md",
        " M .openspec-kit/bin/governance-confirm-frame.mjs",
        " M .openspec-kit/bin/osgk.mjs",
        " M .openspec-kit/config/agent-actions/governance.confirm-frame.yaml",
        " M .openspec-kit/config/agent-actions/schemas/authority.schema.json",
        " M .openspec-kit/config/agent-actions/schemas/governed-frame.schema.json",
        " M .openspec-kit/config/agent-actions/schemas/judgment.schema.json",
        " D .openspec-kit/config/agent-actions/schemas/relationship.schema.json",
        " D .openspec-kit/config/agent-actions/schemas/validity.schema.json",
        " M .openspec-kit/docs/agent-action-runtime.md",
        " M .openspec-kit/lib/agent-action-runtime/action.mjs",
        " D .openspec-kit/lib/agent-action-runtime/config.mjs",
        " M .openspec-kit/lib/agent-action-runtime/contracts.mjs",
        " M .openspec-kit/lib/agent-action-runtime/facts.mjs",
        " M .openspec-kit/lib/agent-action-runtime/interfaces.mjs",
        " M .openspec-kit/lib/agent-action-runtime/packet.mjs",
        " M .openspec-kit/lib/agent-action-runtime/render.mjs",
        " M .openspec-kit/lib/agent-action-runtime/snapshot.mjs",
        " M .openspec-kit/lib/governance-qualification/suppliers.mjs",
        " M .openspec-kit/templates/agents-block.md",
        " D .osgk/config.yaml",
        " M .osgk/governed-frame.yaml",
        " M AGENTS.md",
        " M tests/agent-action-runtime.test.mjs",
        " M tests/documentation-target-review.test.mjs"
      ],
      "supplier": "git",
      "source": "git status --porcelain=v1 --untracked-files=all",
      "limitation": "Dirt requires semantic attribution; presence alone proves no authority.",
      "freshness": "every-confirmation",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.196Z",
      "dependencies": {
        "worktree": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "runtime.codex-paseo",
      "value": {
        "status": "supported",
        "codexThread": "<REDACTED_PRIVATE_VALUE>",
        "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
      },
      "supplier": "environment",
      "source": "CODEX_THREAD_ID and PASEO_AGENT_ID",
      "limitation": "Environment bindings identify only the supported development adapter.",
      "freshness": "every-confirmation",
      "failure": "unsupported",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.196Z",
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
        "codexThread": "<REDACTED_PRIVATE_VALUE>",
        "paseoAgent": "<REDACTED_PRIVATE_VALUE>"
      },
      "supplier": "caller",
      "source": "current user, repository, worktree, Codex thread, Paseo agent",
      "limitation": "A matching binding permits lookup, not inheritance or authority.",
      "freshness": "every-confirmation",
      "failure": "blocker",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.196Z",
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
        "value": "contributionRecords:\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/proposal.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/design.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/tasks.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/agent-action-runtime/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governance-action-qualification/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/specs/governed-work/spec.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/plan-review.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\n  - action: \"change-update\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/lib/agent-action-runtime/facts.mjs\"\n  - action: \"change-execute\"\n    path: \"tests/agent-action-runtime.test.mjs\"\n  - action: \"change-execute\"\n    path: \".openspec-kit/docs/agent-action-runtime.md\"\n  - action: \"change-execute\"\n    path: \"openspec/changes/confirm-governed-frame/evidence.md\"\n  - action: \"change-review\"\n    path: \"openspec/changes/confirm-governed-frame/findings.md\"\nframe:\n  authority:\n    permission: \"exact-correction\"\n    provenance:\n      - \"owner final simplification handoff at 757d58f4\"\n      - \"owner instruction: proceed\"\n      - \"Change Review Stage 2 exact correction packet\"\n      - \"trusted full-Governance review; candidate diagnostic supplied no authority\"\n      - \"presiding Plan Review accepted external Stage 1 findings at cc91d32f\"\n      - \"bounded Plan Review restored omitted accepted scenarios after 84c64abe\"\n    scope:\n      - \"existing confirm-governed-frame planning artifacts and lifecycle records\"\n    sequence: []\n  currentAction:\n    id: \"plan-review\"\n    status: \"complete\"\n  relationships:\n    - identity: \"roadmaps/cli-agent-actions#item-1\"\n      kind: \"roadmap\"\n      status: \"qualified\"\n    - kind: \"other\"\n      status: \"absent\"\n    - kind: \"unknown\"\n      status: \"unknown\"\n  schema: \"osgk-governed-frame/v1\"\n  target: \"confirm-governed-frame\"\n  validity:\n    dependencies:\n      - kind: \"reviewed-delivery\"\n        value: \"757d58f4e2616245985932f8e408e4ebf1006e03\"\n      - kind: \"reviewed-plan\"\n        value: \"9d8622257d3d9cca22cfad4109faf29bdffe2cd4\"\n      - kind: \"governance-safety\"\n        value: \"full-governance\"\nschema: \"osgk-governed-frame-snapshot/v1\"\n"
      },
      "supplier": "git",
      "source": "git show observed HEAD root governed-frame snapshot",
      "limitation": "File presence associates committed content only; it authenticates no governed event.",
      "freshness": "head-bound",
      "failure": "qualified-absence",
      "applicability": "always",
      "observedAt": "2026-09-16T01:08:09.196Z",
      "dependencies": {
        "repository": "<REDACTED_HOME>/.paseo/worktrees/2zzjpg1o/confirm-governed-frame",
        "head": "0ed38de95a834bad121b5517ef9eed3e7ad3438e"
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
      "supplier": "osgk-preflight",
      "source": "OpenSpec compatibility preflight",
      "limitation": "Runtime identity does not establish plan quality.",
      "freshness": "invocation",
      "failure": "unknown",
      "applicability": "openspec-target",
      "observedAt": "2026-09-16T01:08:18.335Z",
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
      "supplier": "osgk-preflight",
      "source": "OpenSpec Doctor",
      "limitation": "Health does not establish readiness.",
      "freshness": "invocation",
      "failure": "blocker",
      "applicability": "openspec-target",
      "observedAt": "2026-09-16T01:08:18.336Z",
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
      "supplier": "osgk-preflight",
      "source": "OpenSpec schema diagnostics",
      "limitation": "Schema identity does not establish plan quality.",
      "freshness": "invocation",
      "failure": "conflict",
      "applicability": "openspec-target",
      "observedAt": "2026-09-16T01:08:18.336Z",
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
      "supplier": "openspec",
      "source": "Status and Apply Instructions",
      "limitation": "Identity agreement grants no authority.",
      "freshness": "invocation",
      "failure": "conflict",
      "applicability": "openspec-change",
      "observedAt": "2026-09-16T01:08:18.336Z",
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
      "supplier": "openspec-status",
      "source": "Status artifact inventory",
      "limitation": "Artifact presence is structural only.",
      "freshness": "invocation",
      "failure": "unknown",
      "applicability": "openspec-change",
      "observedAt": "2026-09-16T01:08:18.336Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    },
    {
      "schema": "osgk-observation/v1",
      "definition": "plan.progress",
      "value": {
        "total": 106,
        "complete": 98,
        "remaining": 8,
        "state": "ready"
      },
      "supplier": "openspec-apply",
      "source": "Apply task progress",
      "limitation": "Task state is not proof review or acceptance.",
      "freshness": "invocation",
      "failure": "unknown",
      "applicability": "openspec-change",
      "observedAt": "2026-09-16T01:08:18.336Z",
      "dependencies": {
        "change": "confirm-governed-frame"
      }
    }
  ]
}
```

A submission whose expected/source revision did not match returned without changing revision 1:

```json
{
  "ok": false,
  "error": {
    "code": "confirmation-source-revision-mismatch",
    "message": "confirmation-source-revision-mismatch"
  }
}
```

## 9. Exact rendered control-return footer

The footer renderer received the accepted frame projected into the automatic read-only Change Review handoff, the recorded observations, and the explicit pending-acceptance disposition. Its exact output was:

```text
---

- **Phase:** review
- **Lifecycle position / gate:** completed delivery under review
- **Approval evidence:** automatic delivery-to-review handoff
- **Mode:** roadmap-driven
- **Change / roadmap:** confirm-governed-frame / roadmaps/cli-agent-actions#item-1
- **Branch:** change/confirm-governed-frame
- **Checkpoint / commit:** 0ed38de95a834bad121b5517ef9eed3e7ad3438e; observed change/confirm-governed-frame at 0ed38de95a834bad121b5517ef9eed3e7ad3438e; dirt 30
- **Next recommended action:** owner Human Acceptance HA1–HA3

**Control returned because:** Approval required — HA1–HA3 remain pending explicit owner decisions.
```

- **Diagnostic:** This proves deterministic footer output for the recorded exchange.
- **Client-observed:** The assistant response separately displayed its actual Governance-controlled footer. This artifact does not claim that diagnostic rendering supplied authority.

## 10. Acceptance decisions

- **Owner acceptance: pending (HA1):** Decide whether the ordinary journey, steering, refusal/recovery behavior, checkpoint, header/footer placement, and overall burden are clear and usable.
- **Owner acceptance: pending (HA2):** Decide whether missing state, changed HEAD, available resume/compaction behavior, unsupported adoption, and recovery are understandable without reviving authority.
- **Owner acceptance: pending (HA3):** Review the canonical instruction audit, owner-maintained action/rule/fact definitions, former-fact dispositions, generated owner fact view, and documentation changes; decide whether mechanical supply, semantic uncertainty, ownership, and the journey are coherent.

No section records Human Acceptance, ordinary confirmed-frame restoration, completion, archive, publication, release, deployment, production readiness, Item 2 work, or roadmap advancement.

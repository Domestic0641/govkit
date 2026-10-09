# OpenSpec Governance Kit for Pi

This Pi package registers bounded public `web_search` and result-scoped
`web_read` for the ordinary main Pi agent, plus one narrow tool for governed
isolated Stage 1 calls. Main-agent web access uses the qualified
`openai-codex` model and credential, not the model selected for the chat
session. If no supported Codex model or credential is available, the tools
fail closed with an explicit error and use no other search provider. The
contained Stage 1 child receives a
separately bounded web context and keeps its exact selected Stage 1 model. The
package uses the exact
`pi-web-access@0.27.0` current-model OpenAI search implementation through its
pinned private source export; only the OSGK extension is loaded. OSGK retains
the bounded tool policy, citation state, and role-specific failure behavior.
An isolated call has a provisional ten-minute overall ceiling, separate from
its shorter web-operation and aggregate web budgets. Governance, profile
selection, packets, review decisions, and acceptance remain in the compatible
OSGK project.

For each ordinary main-agent turn in a compatible OSGK project, the package
also adds brief system guidance to report meaningful progress and what comes
next during longer tool work. The guidance discourages routine per-tool
narration and makes clear that an interim update does not return control. It is
qualitative model guidance, not a timer or frequency guarantee. Isolated Stage
1 sessions disable extensions and retain only the fixed role prompt, so they
do not inherit this guidance.

Follow the project's canonical [install-or-upgrade guide](../../docs/install-or-upgrade.md)
for harness prerequisites and project setup. From the compatible OSGK project,
ask its preflight whether this user-level package needs installation or upgrade:

```sh
node .openspec-kit/bin/pi-compatibility-preflight.mjs
```

Run the exact `pi install` command only when the human-readable result
recommends installation or upgrade. An extension that stays inside the
project's compatibility generation keeps working; a newer extension is only
recommended. The compatibility protocol—not this README—owns the compatibility
generation and the recommended release.

Pi extensions execute with user permissions. Review this package before
installing it. Remove it with `pi remove git:github.com/Domestic0641/openspec-governance-kit`.

## Candidate Governance delivery timing

On pinned Pi 0.84.4/Paseo 0.8.0, the candidate keeps ordinary
`before_agent_start` preparation and binds it to finalized native input at
`context`. Direct steering/follow-up can bypass that preparation hook. Context
therefore recognizes every new native user occurrence in order, including after
valid-determination retirement. Identical text is not an occurrence identity.

`message_end` is not final persistence: later handlers can replace a message.
Input recognition and manual-recovery reconciliation instead require
finalized native and outgoing messages plus applicable fresh binding checks.
Queue acceptance and successful responses grant no permission or retrospective
control of in-flight tools. Native follow-up support does not prove Paseo-facing
availability. Internal cycles need no reassessment, resubmission or acknowledgement.

These are source-level candidate contracts, not established host behavior.
Injection remains suspended during repair. Owner changed-render review precedes
fixtures; live correctness, comparison and restoration/reload require their own
authorization. See the [runtime guide](../../docs/agent-action-runtime.md#human-input-and-single-delivery-lifetime).

## Generated policy and single initial delivery

The three actions reference stable Frame Decision Rules and Working mode guidance generated from governed-routing.md into managed AGENTS. Each eligible delivered human input gets one preparation and initial private projection, including ordinary clarification answers and delivered steering. Later internal requests get no additional dynamic CGF body.

The candidate checks the required canonical kernel against Pi's effective system-prompt string and retains independent source/session/worktree/ancestry/receipt checks. Missing or stale essential context stops affected work or uses existing qualified manual recovery, not repeated normal packets. No provider payload rewriting, live reload, new controller or persistent chat is introduced. Actual state/conversation/workflow availability and downstream prompt changes still need affected host verification; the getter is not final provider acceptance.

See [the runtime guide](../../docs/agent-action-runtime.md#generated-stable-rules) for source ownership, qualification and accounting. Source inspection, generation and small action size are not host behavior, model compliance or token savings. Changed-render owner review precedes fixtures; live checks, B-only measurement and activation remain separately gated. Existing pause settings are not changed.

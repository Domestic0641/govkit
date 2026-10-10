# OpenSpec Governance Kit for Pi

This user-level Pi extension connects a compatible OSGK project to native
Governance delivery and recording. For each eligible delivered human message,
the qualified adapter supplies one private, turn-specific instruction packet.
It does not post that packet as agent chat or repeat it on internal tool/model
continuations. Stable project policy comes from generated AGENTS.md.

The extension also supplies bounded web tools, an isolated Stage 1 review tool,
and main-agent progress guidance. It grants no project scope, implementation,
acceptance, publication or activation authority.

## Install and load one copy

Follow the canonical [install-or-upgrade guide](../../docs/install-or-upgrade.md#install-the-pi-extension)
for compatibility checking, the exact recommended release command, project
trust, startup diagnostics and separately authorized route qualification.
Project Kit installation does not itself install or load this user-level package.
For local development, use the
[maintainer source setup](https://github.com/Domestic0641/openspec-governance-kit/blob/main/README.md#source-pi-extension-development)
instead; a released Git package does not load source-worktree edits.
Never load both copies together. Installation success is not proof of native
binding or automatic delivery on a particular host.

Without the extension, [manual CLI retrieval](../../docs/agent-action-runtime.md#manual-cli-retrieval-and-recovery)
can serve instructions and validate explicit input, but cannot replace automatic
delivery or qualified native-history continuity.

## Bounded tools and progress guidance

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

Pi extensions execute with user permissions. Review this package before
installing it; installation, removal, trust changes and reload require applicable
authority. Removal commands belong to the canonical install guide.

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

These describe candidate contracts; they do not certify every host or route.
Existing session pause settings remain in force until authorized activation.
Owner changed-render review precedes fixtures; live correctness, comparison and restoration/reload require their own
authorization. See the [runtime guide](../../docs/agent-action-runtime.md#human-input-and-single-delivery-lifetime).

## Generated policy and single initial delivery

The three actions reference stable Frame Decision Rules and working mode guidance
from governed-routing.md, generated into project AGENTS.md. Each eligible delivered
human input receives one preparation and initial private projection, including
ordinary clarification replies and delivered steering. Later internal requests
receive no additional dynamic Governance body.

The candidate compares required stable policy with Pi's effective system prompt.
Independent source, session, worktree, ancestry and receipt checks still apply.
Missing or stale essential context stops affected work or uses qualified manual
recovery; it does not trigger repeated normal packets. There is no provider
payload rewrite, automatic policy reload, new controller or persistent guidance
chat. Checking Pi's prompt is not proof of final provider acceptance. Actual
state, conversation and workflow availability—and downstream prompt changes—need
verification on the affected host.

The [runtime guide](../../docs/agent-action-runtime.md#generated-stable-rules)
owns source qualification and accounting. Source inspection, generation or a small
packet is not evidence of host behavior, model compliance or token savings.
Changed-render owner review precedes fixtures. Live checks, candidate-only
measurement and activation need their own authority; existing pause settings do
not change.

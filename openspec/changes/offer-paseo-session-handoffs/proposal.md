## Why

At each lifecycle transition the owner currently does the move by hand: create
the Paseo workspace, open a session in it, choose a model, and paste the
continuation or review packet. Accepted `governed-work` and `change-initiation`
rules deliberately stop provisioning there: OSGK must not launch a provider,
choose a model or wait for an agent. The owner wants the agent to offer to do
those steps, while keeping today's manual handoff whenever the owner declines
or anything fails.

## What Changes

- At a covered transition, the agent asks one question: open a new Paseo
  session for this handoff?
  - **No:** the existing manual, copyable handoff is returned unchanged.
  - **Yes:** the owner may name the model and reasoning level. The agent creates
    or reuses the workspace, starts the session there and sends the packet.
- One small, harness-neutral **session-handoff adapter** behind a new `./osgk`
  action. It has five operations: `start` (a session in a workspace with a
  packet), `send`, `wait`, `collect` and `detach`. There are two
  implementations:
  - **manual:** today's copyable handoff. It is also the fallback on any
    refusal or failure.
  - **paseo:** drives the public Paseo CLI (0.8.0 surface: `run --workspace …
    --provider … --model … --thinking …`, `send --prompt-file`, `wait`,
    `inspect`, `agent detach`). It never uses injected Paseo MCP agent tools.
- **Covered transitions:**
  1. **Change Initiate:** after the existing workspace helper verifies the
     workspace, launch the Initiate continuation there.
  2. **Isolated Plan and Change Review:** when the owner chooses it as the
     route, Stage 1 runs as a Paseo reviewer session in the change workspace.
     The session receives the frozen Stage 1 packet and returns one result to
     the presiding agent. A post-check proves the repository is unchanged. The
     registered Pi `osgk_isolated_review` route remains available.
  3. **Other lifecycle handoffs and agent-to-agent packets,** for example Plan
     Review → Execute, or an owner request to open a new session to begin
     execution.
- **Authority.** The owner's "yes" is launch authority and is recorded in the
  sent packet, the same way a pasted continuation stands in for owner
  direction today. It authorizes only that launch. Each receiving session still
  runs its own placement check (`--verify-session` where applicable),
  Governance and admission.
- **Platform.** Linux with a local Paseo host only. Elsewhere, and on any
  adapter refusal, the agent returns the manual handoff.
- **BREAKING (contract relaxation):** the accepted "provisioning SHALL NOT
  launch a provider, choose a model, wait for an agent" and "the operating agent
  SHALL NOT directly launch agent CLIs or unregistered adapters" rules are
  narrowed so that they permit this one registered, owner-approved launch
  route. All other prohibitions remain.

**Out of scope:** remote Paseo hosts (agentless remote command execution belongs
to the `enable-agentless-windows-command-execution-via-paseo` direction), Windows
launch, Paseo MCP agent tools, launching without the owner's approval,
schedulers, registries, monitoring loops, persistent session state, and
delegated execution (`persistent-delegated-change-execute-sessions`).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: Paseo provisioning may now be followed by an owner-approved
  session launch through the registered adapter. A new requirement defines the
  offer, the adapter contract, its authority, fallback, platform limits and
  prohibitions.
- `change-initiation`: the Paseo-hosted transition may offer to launch the
  destination Initiate session instead of only returning the copyable
  continuation. The source session still ends after the handoff.
- `governed-review`: isolated Stage 1 supports a second registered,
  owner-selected route, a Paseo reviewer session, with read-only post-check and
  manual fallback. The ban on unregistered launches is otherwise unchanged.

Unchanged-compatible owners (no delta): `plan-review` and `change-review`
consume the shared isolated Stage 1 contract and keep their own rules;
`change-execution` admission is unchanged because a launched session is
admitted exactly like a manually opened one.

## Roadmap relationship

This is a **standalone** change chosen by the owner ("Let's do Standalone")
after an informed disclosure. The `cli-agent-actions` roadmap's conditional
item "canonical target placement and workspace routing" overlaps with this
change. This change does not promote, activate or update that item. It does not
depend on roadmap Items 2–4 and makes no roadmap writes. Accepted risk: the
roadmap and practice may drift until a later Roadmap Develop run.

Comparison with the published roadmap at `bfaba048`: the roadmap keeps safe
manual handoffs as the baseline and excludes an "orchestration framework" and
a "portable authority grant". This change is consistent with both:

- the manual handoff remains the default and the fallback;
- the adapter is one small launch action, not a framework;
- the owner's "yes" authorizes only that launch, not later work.

## Sequencing and overlap

`improve-governance-confirmation-performance-and-errors` (active, on its own
branch) also modifies `change-initiation` and `governed-work`. The owner reports
it is nearly done. **Execution of this change waits until that change is
integrated into `main`**, then rebases and reconciles these deltas with its
accepted specifications before implementation.

Related improvement packets inspected; all remain advisory and none is adopted:
`improvements/bugs/reuse-qualified-initiate-workspace`,
`improvements/features/persistent-delegated-change-execute-sessions`,
`improvements/bugs/require-owner-approval-for-fresh-context-review`. The review
route aligns with the last of these: a Paseo reviewer session is dispatched
only on an explicit owner choice.

## Planning provenance

The owner asked to investigate using Paseo orchestration to reduce manual
workspace and session handoffs, then directed the work into Change Initiate. The
owner approved the planning meaning recorded here ("approve"). That approval
covers planning only. It grants no implementation, publication or Plan Review
stability.

## Impact

- New: `.openspec-kit/bin/session-handoff.mjs` (action entry) and
  `.openspec-kit/lib/session-handoff/` (contract, manual and Paseo
  implementations); one `./osgk` action registration; tests under `tests/`.
- Changed guidance: `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/isolated-agent-profiles.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`, and the
  `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review` skills.
- Unchanged: `.openspec-kit/bin/paseo-workspace.mjs` provisioning behavior,
  the Pi isolated-review adapter, the native (non-Paseo) routes.
- Dependency: Paseo CLI ≥ 0.8.0 on Linux, used only when the owner says yes.

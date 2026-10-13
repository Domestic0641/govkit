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
- One small, harness-neutral **session-handoff adapter**, as a helper script
  beside `paseo-workspace.mjs` (not an `./osgk` action). It has five operations: `start` (a new session in the resolved workspace, with a
  packet), `send`, `wait`, `collect` and `detach`. There are two
  implementations:
  - **manual:** today's copyable handoff. It is also the fallback on any
    refusal or failure.
  - **paseo:** drives the public Paseo CLI. It starts a new session in the
    resolved workspace by ID with a short holding prompt, confirms the session's
    directory, then sends the packet from a file. It never uses injected Paseo
    MCP agent tools.
- **Upgrade Paseo** on this Linux host from 0.8.0 to the latest release
  (0.11.2 on npm at planning time) at the start of execution, and build and
  verify against that version. The "reviewed public command surface" in
  `harness-workspaces.md` moves to the upgraded version.
- **Placement:** one Paseo project per repository (same name on every host) and
  one workspace per change. Every launch targets the one resolved workspace by
  ID and never creates a workspace. A missing project is created once
  automatically; duplicates stop with a manual handoff.
- **Covered transitions:**
  1. **Change Initiate:** after the existing workspace helper verifies the
     workspace, launch the Initiate continuation there.
  2. **Isolated Plan and Change Review:** when the owner chooses it as the
     route, Stage 1 runs as a new Paseo reviewer session in the change
     workspace. The owner accepted that this route guarantees a **fresh
     context**, not tool isolation: the session receives only the frozen
     packet, may load project instructions and tools, and is labeled
     accordingly. A wider post-check confirms the repository is unchanged. The
     registered Pi `osgk_isolated_review` route remains available.
  3. **Other lifecycle handoffs and agent-to-agent packets,** for example Plan
     Review → Execute, or an owner request to open a new session to begin
     execution.
- **Authority.** The owner's "yes" is recorded in the sent packet and is
  authentic owner direction for that one handoff (its target, entry and quoted
  direction), exactly as a pasted continuation is today. The receiving session
  may establish its working state from it without asking again, still runs its
  own placement and admission checks, and asks the owner if the packet does not
  match where it runs. The approval is never reused.
- **Platform.** Linux with a local Paseo host only. Elsewhere, and on any
  adapter refusal, the agent returns the manual handoff.
- **BREAKING (contract relaxation):** these accepted rules gain one exception
  for the owner-approved launch; all other prohibitions remain:
  - `governed-work` provisioning: no provider launch, model choice or wait;
  - `governed-work` placement: only an "owner-started" destination applies;
  - `change-initiation`: no automatic provider launch;
  - `governed-review`: no launch of agent CLIs or unregistered adapters, and
    strict isolation (the Paseo route is fresh-context only);
  - `plan-review`, `change-review`: "owner-started destination" and no
    provider or replacement-agent launch;
  - `change-execution`: "owner-started destination" and no provider start.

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
  A further new requirement fixes Paseo placement: one project per repository,
  one workspace per change. The `Governed mutation uses generic Git placement`
  requirement accepts a launched destination.
- `governed-review`: isolated Stage 1 supports a second owner-selected route, a
  fresh-context Paseo reviewer session, with a wider post-check and manual
  fallback.
- `plan-review`, `change-review`, `change-execution`: the destination may be
  the owner-approved launched session; the provider-launch prohibition gains
  that single exception.

## Roadmap relationship

This is a **standalone** change chosen by the owner ("Let's do Standalone")
after an informed disclosure. The `cli-agent-actions` roadmap's conditional
item "canonical target placement and workspace routing" overlaps with this
change. This change does not promote, activate or update that item. It does not
depend on roadmap Items 2–4 and makes no roadmap writes. Accepted risk: the
roadmap and practice may drift until a later Roadmap Develop run. After Plan
Review added the one-project/one-workspace placement rule, this change overlaps
more of that conditional item; the owner reconfirmed accepting the drift
("accept the drift"). There is no universal host matrix: the rule is enforced
on the local Linux host only.

Comparison with the published roadmap at `bfaba048`: the roadmap keeps safe
manual handoffs as the baseline and excludes an "orchestration framework" and
a "portable authority grant". This change is consistent with both:

- the manual handoff remains the default and the fallback;
- the adapter is one small launch action, not a framework;
- the owner's "yes" is bound to one handoff and is never reused, so it is not
  a portable authority grant.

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
owner approved the planning meaning recorded here ("approve"). Plan Review
Stage 2 corrections were then approved ("approve"), with owner decisions: fresh
context is enough for the Paseo reviewer; an approved handoff is
owner-authorized; a helper, not an action; include one project per repository
and one workspace per change; Paseo may create a missing project; accept the
roadmap drift; and upgrade Paseo to the latest version as part of this change.
Those approvals cover planning only. It grants no implementation, publication or Plan Review
stability.

## Impact

- New: `.openspec-kit/bin/session-handoff.mjs` (helper entry) and
  `.openspec-kit/lib/session-handoff/` (contract, manual and Paseo
  implementations); tests under `tests/`.
- Changed: `.openspec-kit/lib/governed-workspace.mjs` and
  `paseo-workspace.mjs` for project/workspace resolution and the explicit
  `--project` argument only.
- Host: the local Paseo CLI and daemon are upgraded to the latest release.
- Changed guidance: `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/isolated-agent-profiles.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`, and the
  `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review`, `osgk-change-execute` skills.
- Unchanged: the Pi isolated-review adapter and the native (non-Paseo) routes.
- Dependency: the upgraded Paseo CLI on Linux, used only when the owner says
  yes.

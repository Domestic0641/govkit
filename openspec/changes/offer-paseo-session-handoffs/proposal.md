## Why

At each lifecycle transition the owner currently does the move by hand: create
the Paseo workspace, open a session in it, choose a model, and paste the
continuation or review packet. Accepted rules deliberately stop provisioning
there: OSGK must not launch a provider, choose a model or wait for an agent.
The owner wants less manual intervention in creating sessions and routing work
between agents, using Paseo as the framework. Whenever the owner asks for a
session, or approves a step that clearly needs one, the agent should start it.
Today's manual handoff remains for when the owner declines or anything fails.

## What Changes

- **Launch on owner approval.** At a covered transition the agent launches a
  new Paseo session when the owner has approved it; otherwise it returns
  today's manual, copyable handoff. Approval comes from one of these sources:
  - **the owner asks for a session:** any explicit request to start or open a
    new session for identified change-lifecycle work. The agent acts on it
    without asking again;
  - **Change Initiate:** the owner's approval of the confirmed planning meaning
    also approves creating the branch and workspace and moving the Initiate
    work into a new session there;
  - **isolated review:** the owner's local-or-external choice (below);
  - **otherwise:** the owner's yes to one launch offer, for example "start
    execution in a new session?" after a stable plan.
  A no, silence or no answer gives the manual handoff.
- **Models come from Pi.** Launches use the Paseo `pi` provider unless the owner
  names another. The owner may name a model and reasoning level from Pi's model
  list: an OpenAI subscription, Claude through the Pi Claude bridge, or,
  rarely, DeepSeek through OpenRouter. OSGK never picks or substitutes a model
  or reasoning level. When asking, the agent recommends one model
  and reasoning level with a short reason based on the task's cognitive demand
  and lists other options; only the owner's choice is used.
- **One small, harness-neutral session-handoff helper,** a script beside
  `paseo-workspace.mjs` (not an `./osgk` action). Its operations are `start` (a
  new session in the resolved workspace, with a packet), `wait`, `collect`,
  `end` and `detach`. It has two implementations:
  - **manual:** today's copyable handoff. It is also the fallback on any
    refusal or failure.
  - **paseo:** drives the public Paseo CLI. It starts a new session in the
    resolved workspace by ID with a short holding prompt, confirms the
    session's directory, then sends the packet from a file. It never uses
    injected Paseo MCP agent tools.
- **Paseo version.** The local host already runs Paseo 0.11.2, the latest
  release at update time. Execution confirms the installed version and command
  help, upgrades only if a newer release is out, and builds against the
  confirmed version. The "reviewed public command surface" in
  `harness-workspaces.md` moves to that version.
- **Placement:** one Paseo project per repository (same name on every host) and
  one workspace per change. Every launch targets the one resolved workspace by
  ID and never creates a workspace. A missing project is created once
  automatically; duplicates stop with a manual handoff.
- **Covered transitions:**
  1. **Change Initiate:** after the existing workspace helper verifies the
     workspace, the Initiate continuation is launched there.
  2. **Isolated Plan and Change Review:** Review Preflight decides whether
     Stage 1 is isolated, as today. When it is, the agent asks one question:
     local reviewer (recommending one model and reasoning level, with other
     options) or external reviewer. A local reviewer always runs as a new
     **contained** Paseo session on the `pi-reviewer` profile: a per-host Paseo
     custom provider that runs Pi with read-only tools only, extension discovery
     disabled and only a verified Claude bridge extension explicitly allowlisted,
     no skills, MCP, web or project instructions. OSGK checks the profile and
     allowlisted bridge identity before
     each dispatch but never edits Paseo settings. The bridge runs with process
     permissions: its hooks and optional tools must pass the containment probe;
     an allowlist alone is not a sandbox. A wider post-check confirms
     the repository is unchanged. If the local reviewer is unavailable, the
     review goes to the external reviewer.
  3. **Other change-lifecycle handoffs into the change workspace,** for
     example Plan Review → Execute. Roadmap Develop and Improvement Capture
     handoffs stay manual.
- **Authority.** The approval source is recorded in the sent packet and is
  authentic owner direction for that one handoff (its target, entry and quoted
  direction), exactly as a pasted continuation is today. The receiving session
  may establish its working state from it without asking again. It still runs
  its own placement and admission checks, and asks the owner if the packet
  doesn't match where it runs. The approval is never reused.
- **Platform.** Linux with a local Paseo host only. Elsewhere, and on any
  helper refusal, the agent returns the manual handoff.
- **BREAKING: remove the Pi isolated-review adapter.** The `osgk_isolated_review`
  tool, its tests and the Pi protocol file (`pi-isolated-review-protocol.json`)
  are removed; the extension, preflight and release bundle check the bundled
  source and minimum Pi version directly. The OSGK Pi extension keeps
  delivering Governance context.
- **BREAKING: no local reviewer under native Codex.** Codex is no longer
  supported for local review; under Codex, isolated review uses the external
  reviewer. The owner does not use the
  adapter and wants one local reviewer mechanism. Its accepted requirements in
  `governed-review` and `openspec-runtime-integration` are removed.
- **BREAKING (contract relaxation):** these accepted rules gain one exception
  for the owner-approved launch; all other prohibitions remain:
  - `governed-work`: provisioning may not launch a provider, choose a model or
    wait; only an "owner-started" destination applies placement; a misplaced
    session "stops without launching a replacement agent";
  - `change-initiation`: no automatic provider launch; the destination is
    started by the owner; the producing session's whole response is the
    continuation;
  - `governed-review`: fresh-context review requires a manually opened
    session (an owner-requested launch is now allowed and presides);
  - `plan-review`, `change-review`, `change-execution`, `change-completion`,
    `change-update`: "owner-started destination" and no provider or
    replacement-agent launch.

**Out of scope:** remote Paseo hosts (agentless remote command execution belongs
to the `enable-agentless-windows-command-execution-via-paseo` direction), Windows
launch, Paseo MCP agent tools, roadmap and improvement launches, contained
profiles for other workers, launching without an owner approval source,
schedulers, registries, monitoring loops, persistent session state, and
delegated execution (`persistent-delegated-change-execute-sessions`).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `governed-work`: new requirements define the covered handoffs, the approval
  sources, Pi model choice, the one-handoff authority, the helper and its
  Paseo implementation, the platform limits and fallback, and one project per
  repository with one workspace per change. The provisioning and placement
  requirements accept an approved launch.
- `change-initiation`: an approved launch starts the destination Initiate
  session in the verified workspace. The producing session still ends after the
  handoff, and reports the launch instead of returning the whole-response
  continuation when the launch delivered it.
- `governed-review`: new requirements add the local-or-external question, the
  contained `pi-reviewer` profile, a wider post-check, a per-host probe record and the external
  fallback; the profile, failure and future-harness requirements are rewritten
  for it; the four Pi adapter requirements are removed; owner-requested review
  sessions are allowed.
- `openspec-runtime-integration`: the three Pi isolated-review requirements are
  removed; a new requirement checks extension compatibility without a protocol
  file; progress-guidance, diagnostics and web-research text drop the adapter
  and protocol.
- `release-readiness`, `distribution-boundary`: the release binds the bundled
  source and minimum Pi version instead of a protocol file; the minimum Pi
  version rises only when the extension needs a newer Pi.
- `roadmap-development`: Roadmap Develop has no local isolated reviewer;
  isolated roadmap Stage 1 uses the manual or External Advisory packet.
- `plan-review`: rigor informs the recommended reasoning instead of a Codex
  model mapping, and an unavailable local reviewer goes external instead of a
  substituted fallback.
- `plan-review`, `change-review`, `change-execution`, `change-completion`,
  `change-update`: the destination may be the owner-approved launched session;
  the provider-launch prohibition gains that single exception.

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

- the manual handoff remains available on every route and is the fallback;
- the helper is one small launch action, not a framework;
- each approval is bound to one handoff and is never reused, so it is not a
  portable authority grant. Treating an owner's request for a session as
  approval binds it to that requested session only.

The later approved execution correction preserves the outcome above while
qualifying upstream `fdd14fab` for integration: strict projected-spec validation
and per-round Plan Review rehearsal remain intact. Reference closure explicitly
admits only the required historical older-updater note, not a live adapter route.
H9 remained unqualified under that correction. A later owner-approved H9
correction adds a probe-only argument-recording wrapper and one fresh probe
window; it grants no containment waiver or reduction in local Claude support. Windows host availability
may unblock the already-approved checks, but does not expand their scope.

## Sequencing and overlap

`improve-governance-confirmation-performance-and-errors` was integrated into
`main` before this update. This branch merged `origin/main` at `24cc0f59`; the
merge preserves `a70c0724`, the checkpoint the external review relied on.
It merged `origin/main` `a7e9eb33` again at `7f755e54`; Plan Review Round 5
found no targeted requirement changed, and `make-governed-execution-incremental`
and the recovery standard are now on `main`. Every
delta is rebuilt on the current accepted text. Upstream split the old long
requirements into smaller ones, so the deltas now target those smaller
requirements. The same launch prohibitions also appeared in `change-completion`
and `change-update`, which are added to keep the rule consistent.

Related improvement packets inspected; all remain advisory and none is adopted:
`improvements/bugs/reuse-qualified-initiate-workspace`,
`improvements/features/persistent-delegated-change-execute-sessions`,
`improvements/bugs/require-owner-approval-for-fresh-context-review`. The review
route partly diverges from the last of these by owner decision: that packet
asks that neither route be a default. Here the owner chooses local or external
before any isolated review, with no default between them, but the workflow,
not the owner, chooses the local mechanism.

## Planning provenance

The owner asked to investigate using Paseo orchestration to reduce manual
workspace and session handoffs, then directed the work into Change Initiate. The
owner approved the planning meaning recorded here ("approve"). Plan Review
Stage 2 corrections were then approved ("approve"), with owner decisions: fresh
context is enough for the Paseo reviewer; an approved handoff is
owner-authorized; a helper, not an action; include one project per repository
and one workspace per change; Paseo may create a missing project; accept the
roadmap drift; and work from the latest Paseo version. In a later Change Update
("proceed with what you've proposed") the owner added: any request to start a
session is enough; approving the Initiate meaning also approves the launch;
isolated review opens a Paseo reviewer session after asking for model and
reasoning; and models come from Pi (OpenAI subscription, Claude through the Pi
Claude bridge, occasionally DeepSeek through OpenRouter). The owner then added that the agent may recommend a model based on the task's cognitive demand. In Plan Review Round 2 the owner approved: launches cover change-lifecycle handoffs only; Preflight decides isolation and the owner chooses only local or external, with a recommended model and options for local; the local reviewer runs on a contained `pi-reviewer` Paseo profile; an unavailable local reviewer goes to the external reviewer; the Pi isolated-review adapter is removed in this change ("I just want you to remove it"); and two read-only Windows checks. In Round 3, after an independent external review, the owner approved deleting the Pi protocol file instead of renaming it, dropping local review under Codex (external reviewer instead), and up to seven bounded launches. These approvals cover
planning only. They grant no implementation, publication or Plan Review
stability.

## Impact

- New: `.openspec-kit/bin/session-handoff.mjs` (helper entry) and
  `.openspec-kit/lib/session-handoff/` (contract, manual and Paseo
  implementations); tests under `tests/`.
- Changed: `.openspec-kit/lib/governed-workspace.mjs` and
  `paseo-workspace.mjs` for project/workspace resolution and the explicit
  `--project` argument only.
- Host: the local Paseo CLI is confirmed at the latest release and upgraded
  only if a newer one exists.
- Changed guidance: `.openspec-kit/standards/harness-workspaces.md`,
  `.openspec-kit/standards/review-and-response.md`,
  `.openspec-kit/standards/isolated-agent-profiles.md`,
  `.openspec-kit/standards/operations-and-handoffs.md`, and the
  `osgk-change-initiate`, `osgk-plan-review`, `osgk-change-review`,
  `osgk-change-execute`, `osgk-change-complete` and `osgk-change-update`
  skills.
- Removed: the `osgk_isolated_review` tool in `.openspec-kit/pi/package/extensions/index.ts`,
  `.openspec-kit/config/pi-isolated-review-protocol.json`, adapter parts of
  `pi-compatibility-preflight.mjs` and `pi-bundled-source.mjs`, release-bundle
  and test-inventory entries, and `tests/pi-isolated-review.test.mjs`; adapter
  guidance in the Pi package README and `docs/testing.md`.
- Host: the owner installs the `pi-reviewer` Paseo profile; one read-only
  extension check on each Windows host.
- Unchanged: the native (non-Paseo) lifecycle routes and Governance context
  delivery. Native Codex isolated review now goes to the external reviewer.
- Dependency: the Paseo CLI on Linux, used only with an owner approval source.

## Approved execution correction — Claude bridge allowlist

Execution observed that disabling extensions removes Claude bridge models.
The owner rejected narrowing local support and requested an allowlist exception,
then approved loading only the verified Claude bridge while discovery stays
disabled. Change Update reconciles the reviewer contract; bounded Plan Review
precedes resumed execution. No change to ordinary Pi configuration is approved
or needed. The exact profile and proof obligations are in design.md's
*Contained reviewer profile* and tasks 1.1, 4.1 and 4.3.2.

# OpenSpec Governance Kit

The OpenSpec Governance Kit is a lightweight set of governance guidance,
templates, and agent workflows for planning, delivering, reviewing, and
completing AI-assisted software changes. It keeps scope, authority, evidence,
and remaining owner decisions visible while letting you ask for outcomes in
ordinary language.

The Kit separates strategy, change planning, execution, review, Human Acceptance
and completion. The agent selects the applicable workflow and stops when your
authority or judgment is required.

The documented automatic confirmation route uses Pi through Paseo. Project-file
installation does not universally require Paseo; standalone Pi automatic delivery
remains independently unqualified. Source/host qualification and activation are
separate from the availability of maintenance workflows.

## Use OSGK in a project

- [Install or upgrade OSGK](.openspec-kit/docs/install-or-upgrade.md) — check
  prerequisites and choose the exact fresh-install, ordinary-upgrade, or
  recovery procedure for your project and bundled Pi extension.
- [OpenSpec runtime journey](.openspec-kit/docs/openspec-integration.md#shared-runtime-preparation-and-invocation) — prepare the project-selected OpenSpec version, use the supported invocation route and recover from refusal. Older projects retain global 1.8.0; preparation and activation require separate authority.
- [Get started using OSGK](.openspec-kit/docs/getting-started.md) — begin work
  after installation.
- [Installed Kit overview](.openspec-kit/README.md) — find the purpose, scoped requirements and
  main user guides.

User documentation belongs under `.openspec-kit/` because that directory is
distributed into projects that use OSGK.

## Maintain OSGK

- [Maintainer documentation index](docs/README.md) — find source architecture,
  release, testing, and maintenance guidance.
- [Frame Decision Rules](.openspec-kit/templates/agents-block.md#frame-decision-rules) — maintained mode, target and authorized-entry definitions; [root AGENTS.md](AGENTS.md#frame-decision-rules) carries the generated effective copy.

Maintainer documentation belongs under `docs/`. It explains this source
repository and is not a second installation manual.

Read [AGENTS.md](AGENTS.md) before changing the Kit. The distributable payload
is selected by [`.openspec-kit/distribution.txt`](.openspec-kit/distribution.txt).
Roadmaps, active OpenSpec changes, tests, and source-maintenance documentation
remain project-owned.

### Generated OpenSpec integration

This repository also tracks OpenSpec-generated integration in
`.agents/skills/openspec-*/`. Those workflows are generated from exact
`@fission-ai/openspec@1.14.1`, are outside the distributable payload, and are
distinct from the Kit-owned `.agents/skills/osgk-*/` workflows. Read the
[OpenSpec integration guide](.openspec-kit/docs/openspec-integration.md) before
maintaining them.

### Source Pi extension development

This repository contains both the OSGK Pi extension and the project runtime that the extension reads. **A released extension alone does not isolate a governing session from edited OSGK source files.** The extension reads runtime helpers, action sources and policy from the active session checkout (`ctx.cwd`). Updating those files during a session can produce a source mismatch or change the material available to later module imports. There is no automatic policy hot reload and no guarantee that an already-running process uses a coherent frozen set of edited sources.

For source development, load the qualified worktree entry, not the published package. The released Git package does not load changes to the extension's local `index.ts`. The thin source entry is `.pi/extensions/osgk.ts`, forwarding to
`.openspec-kit/pi/package/extensions/index.ts`. Root `package.json` declares
source-test dependencies, not a Pi Git-package manifest. The supported Pi host
loader supplies native Pi/typebox imports; OSGK has no web runtime dependency. A separate Git worktree does not inherit installed dependencies from the primary checkout.

#### Distinguish governing and experimental environments

OSGK maintains custom activity records **inside the corresponding Pi session history**. Those records cannot substitute for correct source and worktree placement. A second session does not isolate a governing session if both sessions read runtime sources from the same checkout being edited.

| Question | Stable governing environment | Experimental test environment |
|---|---|---|
| Purpose | Continue qualified authorized work under known source | Inspect and qualify an extension or runtime candidate |
| Runtime source | One exact unchanged governing checkout/commit, including `.openspec-kit/lib/agent-action-runtime/`, action commands/YAML/procedures, policy and loaded AGENTS context | A separate exact candidate checkout/worktree with its own runtime/config/policy, used only for eligible bounded testing |
| Extension | One unchanged bundled implementation from that governing checkout, as actually loaded | One deliberately selected local extension entry; never load both OSGK copies together |
| Dependencies | The governing checkout's actual compatible dependencies and resolved imported modules | The test checkout's own local installed dependencies |
| Session and records | Its own Pi session/history, correct startup cwd, exact Git branch/worktree and qualified Paseo identity when applicable | Its own test Pi session/history, with explicit startup cwd, trust and test restrictions |
| Permitted effects | Only effects allowed by normal receiving-workflow authority and placement; nothing inferred from the environment choice | Only specifically authorized inspections, fixtures, model calls and experiments |
| Change/reload | Do not silently edit governing runtime files or reload an ongoing agent to adopt a candidate | Restart/reload only the named test session with approval; verify the actual changed files and known effects |

**Important placement limitation:** Using different worktrees may isolate *which source bytes a session reads*, but it does not automatically authorize one governed agent to mutate another worktree. The current governed change's canonical branch and worktree, and where required the session startup cwd and `PASEO_AGENT_CWD`, must still satisfy normal OSGK placement. If the proposed stable-governing-session pattern conflicts with these requirements, stop affected work and document that limitation. Do not claim that an arbitrary cross-worktree setup is a supported governance workflow. A genuinely necessary decoupling feature would need its own bounded design, permission and proof.

#### Prepare the source worktree

1. Qualify the repository and worktree through the applicable governed workflow before source mutation. Confirm the exact worktree, branch/checkpoint and actual files to be modified. Do not create an ad hoc test worktree as a bypass of governed placement.
2. From the qualified *source-worktree root*, install its declared dependencies:

   ```sh
   npm install --ignore-scripts --package-lock=false --no-audit --no-fund
   ```

   This installs local dependencies without lifecycle scripts or a new lockfile. It does not upgrade a released extension, change credentials or select an extension for Pi. Preserve any existing lockfile and unrelated local changes.
3. For an authorized normal Pi/Paseo source-development session, use ordinary
   trusted discovery of `.pi/extensions/osgk.ts`. Do not also select the direct
   implementation path in `.pi/settings.json` or an explicit OSGK `-e` path.
   The tracked `.pi/settings.json` keeps `extensions: []`, retaining trusted
   local discovery without a second explicit source selection. Before startup,
   qualify the exact project's package declarations and any host launch inputs.
   Remove only approved conflicting selections and preserve unrelated settings
   and resources. An empty extensions array is not a general extension-disable
   switch.
4. Disposition legacy project package declarations before startup. This source
   checkout temporarily retains an `autoload:false` suppression for the legacy
   global OSGK package. It is valid only while that matching global base remains;
   **retire or deliberately replace the declaration before trusted startup after
   approved removal of that global base**. Without its base, Pi 0.84.4 can acquire
   a project-local package despite `autoload:false`. Do not uninstall a global
   release needed by other projects. Use the
   [controlled legacy transition](.openspec-kit/docs/pi-integration-agent.md)
   for exact inventory, dependent-project disposition and grouped approval.
   For a deliberately isolated approved test, `pi --no-extensions -e ./.pi/extensions/osgk.ts`
   selects the same entry for that run; it does not prove ordinary discovery.
5. Start the exact intended session in the qualified worktree. Resolve project trust through normal Pi controls with owner-approved folder scope; do not silently trust parent directories or change global defaults. Non-interactive Paseo/RPC startup cannot present an interactive trust prompt. An authorized restart may be needed before trust changes affect project resources.
6. Verify the source guard identifies this exact canonical Git root/checkpoint,
   tracked source/protocol/support and intended entry. A development checkout
   may lack consumer install-state; it never fabricates installed-release
   provenance. Consumers still require recognized managed hashes/modes. Inspect
   actual loaded-extension/resource paths, cardinality and conflict diagnostics,
   dependencies, runtime-helper/policy source, Pi version and current worktree.
   One effective tool name does not establish one loaded instance. If Paseo-bound, qualify `PASEO_AGENT_CWD` against the actual startup cwd and canonical branch/worktree. Only after separately authorized checks may the setup be characterized as qualified for a particular test or live route. SDK fixtures and source checks alone do not certify the normal startup path or Governance model behavior.
7. After changes, reload or restart only the named test/session with applicable approval; preserve state and any uncertain effects. Already-running sessions do not acquire a previously failed extension merely because dependencies or settings changed. Do not automatically repeat an unsuccessful live run, copy credentials between worktrees, or activate a candidate by installing it.

These are setup instructions, not authorization for installation, trust changes, new sessions, source mutation, host/model testing, or activation. In particular, **the extension's custom Pi history records are useful context only**; they grant no cross-worktree permission and cannot make an edited source safe for a governing session.

For normal consumer installation use the [canonical install-or-upgrade guide](.openspec-kit/docs/install-or-upgrade.md#start-pi-in-the-project). For manual confirmation/recovery and the OSGK record types in Pi history, use [Working mode confirmation](.openspec-kit/docs/governance-confirmation.md).

OSGK supplies no web tools or web runtime dependency. Independently selected
research extensions remain project-owned and are never automatically passed
to the isolated Stage 1 child.

### Repository line endings

Use LF for repository text and CRLF for `.cmd`/`.bat`. `.gitattributes` enforces
these checkout endings even with `core.autocrlf=true`; Git's automatic detection
leaves detected binary files unchanged. `.editorconfig` requests the same endings
in editors that support it. No machine-wide Git setting change is needed.

The policy does not rewrite files already in a working tree. Preserve uncommitted
changes and scope any later conversion; do not blanket-renormalize this dirty
worktree. Deliberate byte-sensitive fixtures need explicit exceptions if added.
Keep the Kit's CRLF-tolerant parsing and paired LF/CRLF tests: these root policies
are source-repository settings, not installed-user policy, and other projects may
use different checkout rules. See the [focused testing guidance](docs/testing.md#final-cgf-single-delivery-and-conversational-clarification-qualification).

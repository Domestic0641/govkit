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
  recovery procedure for your project and released Pi extension.
- [OpenSpec runtime journey](.openspec-kit/docs/openspec-integration.md#shared-runtime-preparation-and-invocation) — shared preparation, bounded Pi Bash selection, explicit maintenance and recovery; the source selects shared 1.8.0 while older projects retain legacy/global 1.8.0. Packages stay outside the payload, and disposable newer-version tests do not authorize adoption or extension activation.
- [Get started using OSGK](.openspec-kit/docs/getting-started.md) — begin work
  after installation.
- [Installed Kit overview](.openspec-kit/README.md) — find the purpose, scoped requirements and
  main user guides.

User documentation belongs under `.openspec-kit/` because that directory is
distributed into projects that use OSGK.

## Maintain OSGK

- [Maintainer documentation index](docs/README.md) — find source architecture,
  release, testing, and maintenance guidance.
- [Governance rules](.openspec-kit/standards/governed-routing.md) — agent rules
  for working modes, targets and authorized workflow entries.

Maintainer documentation belongs under `docs/`. It explains this source
repository and is not a second installation manual.

Read [AGENTS.md](AGENTS.md) before changing the Kit. The distributable payload
is selected by [`.openspec-kit/distribution.txt`](.openspec-kit/distribution.txt).
Roadmaps, active OpenSpec changes, tests, and source-maintenance documentation
remain project-owned.

### Generated OpenSpec integration

This repository also tracks OpenSpec-generated integration in
`.agents/skills/openspec-*/`. Those workflows are generated from exact
`@fission-ai/openspec@1.8.0`, are outside the distributable payload, and are
distinct from the Kit-owned `.agents/skills/osgk-*/` workflows. Read the
[OpenSpec integration guide](.openspec-kit/docs/openspec-integration.md) before
maintaining them.

### Source Pi extension development

This repository contains both the OSGK Pi extension and the project runtime that the extension reads. **A released extension alone does not isolate a governing session from edited OSGK source files.** The extension reads runtime helpers, action sources and policy from the active session checkout (`ctx.cwd`). Updating those files during a session can produce a source mismatch or change the material available to later module imports. There is no automatic policy hot reload and no guarantee that an already-running process uses a coherent frozen set of edited sources.

For source development, load the qualified worktree entry, not the published package. The released Git package does not load changes to the extension's local `index.ts`. The source entry is `.openspec-kit/pi/package/extensions/index.ts`; root `package.json` declares the Pi manifest and source-worktree dependencies. A separate Git worktree does not inherit installed dependencies from the primary checkout.

#### Distinguish governing and experimental environments

OSGK maintains custom activity records **inside the corresponding Pi session history**. Those records cannot substitute for correct source and worktree placement. A second session does not isolate a governing session if both sessions read runtime sources from the same checkout being edited.

| Question | Stable governing environment | Experimental test environment |
|---|---|---|
| Purpose | Continue qualified authorized work under known source | Inspect and qualify an extension or runtime candidate |
| Runtime source | One exact unchanged governing checkout/commit, including `.openspec-kit/lib/agent-action-runtime/`, action commands/YAML/procedures, policy and loaded AGENTS context | A separate exact candidate checkout/worktree with its own runtime/config/policy, used only for eligible bounded testing |
| Extension | One known-good released or separately qualified source extension, as actually loaded | One deliberately selected local extension entry; never load both OSGK copies together |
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
3. Select exactly one OSGK extension source. For a deliberately isolated interactive **test** session, run from the same test worktree:

   ```sh
   pi --no-extensions -e ./.openspec-kit/pi/package/extensions/index.ts
   ```

   This loads the explicit local entry for this run and disables automatic extension discovery, including other normally discovered extensions. It is neither a package installation nor a persistent settings change. By itself, it does not prove normal Paseo startup or effect authorization.
4. For an **authorized normal Pi/Paseo source-development session**, merge the local source entry into the qualified worktree's `.pi/settings.json` rather than replacing the file:

   ```json
   {
     "extensions": ["../.openspec-kit/pi/package/extensions/index.ts"]
   }
   ```

   This path is relative to `.pi/`, not to the repository root. Preserve other settings and extensions. Use Pi's project resource controls (`pi config -l`) to disable any inherited released OSGK copy for this project; remove duplicate project-local OSGK entries. Do not uninstall a user-level release needed by other projects or modify the installed release clone.
5. Start the exact intended session in the qualified worktree. Resolve project trust through normal Pi controls with owner-approved folder scope; do not silently trust parent directories or change global defaults. Non-interactive Paseo/RPC startup cannot present an interactive trust prompt. An authorized restart may be needed before trust changes affect project resources.
6. Inspect startup diagnostics to verify the actual loaded extension entry, dependencies, runtime-helper/policy source paths, Pi version and current worktree. If Paseo-bound, qualify `PASEO_AGENT_CWD` against the actual startup cwd and canonical branch/worktree. Only after separately authorized checks may the setup be characterized as qualified for a particular test or live route. SDK fixtures and source checks alone do not certify the normal startup path or Governance model behavior.
7. After changes, reload or restart only the named test/session with applicable approval; preserve state and any uncertain effects. Already-running sessions do not acquire a previously failed extension merely because dependencies or settings changed. Do not automatically repeat an unsuccessful live run, copy credentials between worktrees, or activate a candidate by installing it.

These are setup instructions, not authorization for installation, trust changes, new sessions, source mutation, host/model testing, or activation. In particular, **the extension's custom Pi history records are useful context only**; they grant no cross-worktree permission and cannot make an edited source safe for a governing session.

For normal consumer installation use the [canonical install-or-upgrade guide](.openspec-kit/docs/install-or-upgrade.md#configure-the-pi-extension). For manual confirmation/recovery and the OSGK record types in Pi history, use [Working mode confirmation](.openspec-kit/docs/governance-confirmation.md).

`pi-web-access` may be installed in the released package but absent from a new source worktree. That indicates an unmet worktree-local dependency, not evidence that Paseo must be installed, nor that the released package lost its dependency.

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

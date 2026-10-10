# OpenSpec Governance Kit

The OpenSpec Governance Kit is a lightweight set of governance guidance,
templates, and agent workflows for planning, delivering, reviewing, and
completing AI-assisted software changes. It keeps scope, authority, evidence,
and remaining owner decisions visible while letting you ask for outcomes in
ordinary language.

The Kit separates strategy, change planning, execution, review, Human
Acceptance, and completion. The agent selects the applicable workflow and
stops when your authority or judgment is required. Current confirmation delivery
targets Pi through Paseo; source/host qualification and activation remain separate
from the availability of maintenance workflows.

## Use OSGK in a project

- [Install or upgrade OSGK](.openspec-kit/docs/install-or-upgrade.md) — check
  prerequisites and choose the exact fresh-install, ordinary-upgrade, or
  recovery procedure for your project and released Pi extension.
- [Get started using OSGK](.openspec-kit/docs/getting-started.md) — begin work
  after installation.
- [Installed Kit overview](.openspec-kit/README.md) — understand the owner
  workflow and primary actions.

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

This repository also tracks OpenSpec-generated integration in
`.agents/skills/openspec-*/`. Those workflows are generated from exact
`@fission-ai/openspec@1.8.0`, are outside the distributable payload, and are
distinct from the Kit-owned `.agents/skills/osgk-*/` workflows. Read the
[OpenSpec integration guide](.openspec-kit/docs/openspec-integration.md) before
maintaining them.

### Source Pi extension development

**For source development, load the worktree entry—not the published package.**
Use the exact qualified source worktree when developing or testing this extension.
The published Git package does not load your worktree edits. For maintenance
using a released extension, follow the
[consumer installation guide](.openspec-kit/docs/install-or-upgrade.md#install-the-pi-extension).

The source entry is `.openspec-kit/pi/package/extensions/index.ts`; root
`package.json` declares its Pi manifest and dependencies. A separate worktree
does not inherit dependencies from the primary checkout or installed release.
Extensions execute with your user permissions: source loading and project trust
are explicit owner-controlled setup, not implied by reading these instructions.

1. From the qualified source-worktree root, install its declared dependencies:

   ```sh
   npm install --ignore-scripts --package-lock=false --no-audit --no-fund
   ```

   This installs local dependencies without lifecycle scripts or a new lockfile;
   it does not upgrade the released package, change credentials, or select an
   extension. Preserve any existing lockfile and unrelated local changes.
2. Select **one** OSGK extension source. For a deliberately isolated interactive
   source-development session, run from that same worktree:

   ```sh
   pi --no-extensions -e ./.openspec-kit/pi/package/extensions/index.ts
   ```

   This loads the explicit local entry for this run and disables automatic
   extension discovery, including other normally discovered extensions. It is
   not an installation or a settings change, and does not qualify normal Paseo
   startup by itself.

   For normal Pi/Paseo sessions, merge this entry into this worktree's
   `.pi/settings.json` rather than replacing the file:

   ```json
   {
     "extensions": ["../.openspec-kit/pi/package/extensions/index.ts"]
   }
   ```

   The path is relative to `.pi/`, not the repository root. Preserve other
   settings and extensions. Use Pi's project resource controls (`pi config -l`)
   to disable any inherited released OSGK copy for this project; also remove
   duplicate local entries from this project's configuration. Do not uninstall
   the user-level release needed by other projects. Never load released and
   worktree copies together or edit the installed release clone.
3. Start the session in the exact worktree. Resolve its project-trust decision
   through normal Pi controls with the owner's scoped approval; do not silently
   trust parent folders or change the global default. Non-interactive Paseo/RPC
   startup cannot present the interactive trust prompt. A trust change may
   require an authorized restart before project settings are loaded.
4. Check startup diagnostics for the selected local entry and dependency/load
   errors. Then qualify the normal Pi/Paseo route and native binding under its
   separately authorized checks. Dependency presence, a version check, or an
   aliased SDK fixture is not proof of ordinary startup or Governance delivery.
   Configure provider credentials separately for tools that require them; do
   not copy credentials into the worktree.
5. Already-running sessions do not acquire a previously failed extension merely
   because dependencies or settings changed. Reload/restart only the named
   session with applicable authority; preserve its state, do not restart
   unrelated agents, and do not automatically repeat a failed live test.

These commands describe setup; they grant no installation, trust, reload, model
run or candidate activation permission to an agent maintaining the repository.
[Manual CLI recovery](.openspec-kit/docs/agent-action-runtime.md#manual-cli-retrieval-and-recovery)
is not proof that the source extension loaded, and cannot replace its automatic
delivery or qualified native-history continuity.

For example, `pi-web-access` can exist in the installed release while missing
from this worktree. That is a source-dependency setup gap, not evidence that
Paseo needs isolation or that the released extension lost its dependency.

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

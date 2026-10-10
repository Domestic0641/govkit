# OpenSpec Governance Kit

The OpenSpec Governance Kit is a lightweight set of governance guidance,
templates, and agent workflows for planning, delivering, reviewing, and
completing AI-assisted software changes. It keeps scope, authority, evidence,
and remaining owner decisions visible while letting you ask for outcomes in
ordinary language.

The Kit separates strategy, change planning, execution, review, Human
Acceptance, and completion. The agent selects the applicable workflow and
stops when your authority or judgment is required. OSGK supports Codex and Pi.

## Use OSGK in a project

- [Install or upgrade OSGK](.openspec-kit/docs/install-or-upgrade.md) — check
  prerequisites and choose the exact fresh-install, ordinary-upgrade, or
  recovery procedure for Codex or Pi.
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

Install this worktree's declared dependencies before using its source Pi
extension through Pi or Paseo. This applies when `.pi/settings.json` selects the
local source rather than the installed Kit extension. A separate source checkout
does not inherit the installed Kit's `node_modules`.

1. From the qualified source-worktree root, install the dependencies already
   declared in `package.json`:

   ```sh
   npm install --ignore-scripts --package-lock=false --no-audit --no-fund
   ```

   This installs local dependencies without lifecycle scripts or a new lockfile;
   it does not upgrade the installed Kit or edit Pi credentials/settings.
2. Check ordinary Pi/Paseo startup, including Pi's project-trust decision, without
   test-specific dependency aliases. SDK loader checks alone do not exercise the
   CLI trust gate. Apply the owner's scoped trust decision through normal Pi
   controls, reusing sufficient existing authorization rather than asking again.
   Do not silently trust parents or change the global default. A version check or an aliased SDK fixture alone does not
   qualify ordinary startup.
3. Already-running sessions do not gain a previously failed extension just because
   dependencies were installed. Use their normal reload/restart only with
   applicable authority; do not restart unrelated agents or automatically repeat
   a failed live test.

For example, `pi-web-access` can be present in the installed Kit while missing
from this worktree. That is a source-dependency setup gap, not evidence that Paseo
needs isolation or that the installed extension has lost its dependency.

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

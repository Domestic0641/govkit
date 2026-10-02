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

# OpenSpec Governance Kit

The OpenSpec Governance Kit is a lightweight set of governance guidance,
templates, and agent workflows for planning, delivering, reviewing, and
completing AI-assisted software changes. It keeps scope, authority, evidence,
and remaining owner decisions visible while letting you ask for outcomes in
ordinary language.

## Understand how it works

The Kit separates strategy, change planning, execution, review, Human
Acceptance, and completion. The agent selects the applicable workflow and
stops when your authority or judgment is required. Start with the installed
[Kit overview](.openspec-kit/README.md) for the owner workflow and primary
actions. Read the [Governance contract](.openspec-kit/GOVERNANCE.md) for exact
authority, lifecycle, and handoff rules.

## Use a compatible agent harness

OSGK supports Codex and Pi. Codex uses the repository-local workflows under
`.agents/skills/`. Pi requires the separately installed, user-level OSGK Pi
extension in addition to the files installed in each project; project setup
checks compatibility but does not install or upgrade that extension.

After installing OSGK in a project, follow the [Pi extension installation
steps](docs/getting-started.md#install-the-pi-extension) if you use Pi. Codex
users do not need the Pi extension.

## Install or upgrade

Prerequisites are Git, GitHub CLI access to the private canonical repository,
Node.js 20 or newer, and exact OpenSpec 1.8.0. The Kit is not published to an
npm registry, and installation does not require a retained source checkout.

Choose the option that matches your project:

1. **Create a project and install.** Create and commit the project baseline.
2. **Install into an existing project.** Use its existing committed base; unrelated uncommitted work may remain.
3. **Upgrade an installed project.** From that repository, run:

   ```sh
   ./osgk upgrade
   ```

   On Windows, run `.\osgk.cmd upgrade`.

Installation and launcher recovery use the same verified GitHub Release bundle
described in [Get started with the Governance Kit](docs/getting-started.md).
Setup prepares an isolated branch and asks once before the branch push and pull
request; it does not mutate the active branch.

## Find the right guide

- [Getting Started](docs/getting-started.md) — prerequisites and exact install
  or upgrade commands.
- [Toolkit Setup](docs/toolkit-setup.md) — authentication, release verification,
  target classification, approval, failure, cleanup, and recovery.
- [Installed Kit README](.openspec-kit/README.md) — use and upgrade the Kit in
  a project that already contains it.
- [Documentation index](docs/README.md) — maintain this source repository or
  find specifications, roadmaps, standards, and evidence.

## Maintain this repository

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

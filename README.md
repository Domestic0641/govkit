# OpenSpec Governance Kit

This repository is the source and maintenance home for the OpenSpec Governance
Kit: a lightweight set of governance guidance, templates, and agent workflows
for managing AI-assisted software work.

The distributable kit lives in two repository namespaces:

- [`.openspec-kit/`](.openspec-kit/) contains the governance contract, shared
  standards, installed-user documentation, and blank templates.
- [Kit-delivered `osgk-*` workflows](.openspec-kit/README.md#use-the-primary-actions)
  are selected structurally by the distribution contract. Other skill
  namespaces in `.agents/skills/` are project-owned and are not distributed by
  the kit.

The exact distribution boundary is declared in
[`.openspec-kit/distribution.txt`](.openspec-kit/distribution.txt). Everything
outside those payload roots is project-owned maintenance material, including
roadmaps, OpenSpec plans and evidence, source-repository documentation, and
archived work. Source-owned improvement proposals live under
[`improvements/`](improvements/) and are not distributed.

## Generated OpenSpec integration

This repository also tracks OpenSpec-generated integration workflows in
`.agents/skills/openspec-*/`. They support OpenSpec in this source worktree
and are generated directly by the globally resolved, exact required
`@fission-ai/openspec@1.8.0`. They are outside the distributable payload. The
kit's custom distributable workflows use the distinct `.agents/skills/osgk-*/`
namespace. Before maintaining the integration, read the reusable
[OpenSpec integration guide](.openspec-kit/docs/openspec-integration.md); its
preflight and source-generation boundaries are mandatory.

To create a local Git project and install, install into an existing clean
project, or upgrade a recognized current installation, clone the canonical
repository, select the newest canonical stable annotated tag automatically
rather than moving `main`, and use
the single root `osgk` command in [Get started with the
Governance Kit](.openspec-kit/docs/getting-started.md). For broader installed-kit guidance,
start with the [kit README](.openspec-kit/README.md). To maintain this repository, read
[`AGENTS.md`](AGENTS.md) and the project
[documentation index](docs/README.md). The index links the local placement
map, active strategy, reusable kit documentation, and current or archived
OpenSpec records. The project-owned introduction in `AGENTS.md` explains this
source repository; its marked managed block is the reusable governance entry
point used in every project that installs the kit.

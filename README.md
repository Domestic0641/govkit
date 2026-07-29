# OpenSpec Governance Kit

This repository is the source and maintenance home for the OpenSpec Governance
Kit: a lightweight set of governance guidance, templates, and agent workflows
for managing AI-assisted software work.

The distributable kit lives in two repository subfolders:

- [`.openspec-kit/`](.openspec-kit/) contains the governance contract, shared
  standards, installed-user documentation, and blank templates.
- [`.agents/skills/`](.agents/skills/) contains the distributable agent
  workflows.

The exact distribution boundary is declared in
[`.openspec-kit/distribution.txt`](.openspec-kit/distribution.txt). Everything
outside those payload roots is project-owned maintenance material, including
roadmaps, OpenSpec plans and evidence, source-repository documentation, and
archived work.

## Generated OpenSpec integration

This repository also tracks OpenSpec-generated Codex integration workflows in
`.codex/skills/`. They support OpenSpec in this source worktree, and each
file's `generatedBy` field records the upstream OpenSpec version that produced
it. They are not custom Governance Kit workflows and are outside the
distributable payload. The kit's custom distributable workflows live under
`.agents/skills/`.

For guidance on using the installed kit, start with the
[kit README](.openspec-kit/README.md). To maintain this repository, read
[`AGENTS.md`](AGENTS.md) and the project
[documentation index](docs/README.md). The index links the local placement
map, active strategy, reusable kit documentation, and current or archived
OpenSpec records. The project-owned introduction in `AGENTS.md` explains this
source repository; its marked managed block is the reusable governance entry
point used in every project that installs the kit.

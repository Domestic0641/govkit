# OpenSpec Governance Kit

This repository is the source and maintenance home for the OpenSpec Governance
Kit, and it uses the kit to govern its own development.

This file has two layers:

- this project-owned introduction explains how to orient within and maintain
  the kit source repository; and
- the marked managed block below is the reusable, project-neutral entry point
  installed in projects that use the kit. It governs development in any such
  project, including this repository.

Orient before acting:

- `roadmaps/` contains active strategy and any supporting decision context.
- `improvements/` contains active evidence-backed opportunities and archived
  dispositions; packets create no roadmap or change scope by themselves.
- `openspec/` contains active and archived changes, canonical specifications,
  planning artifacts, and durable evidence.
- `.openspec-kit/` and `.agents/skills/osgk-*/` contain the distributable kit.
  Read `.openspec-kit/distribution.txt` for the exact payload boundary.
- `.agents/skills/openspec-*/` contains OpenSpec-generated integration for this
  source worktree, not custom or distributable Governance Kit workflows. Read
  the source `README.md#generated-openspec-integration` section for the
  canonical explanation and `.openspec-kit/docs/openspec-integration.md` before
  maintaining that integration.
- Root documentation describes this source repository and its maintenance work;
  the kit's installed-user orientation begins at `.openspec-kit/README.md`.
- For the project documentation index and links to the local placement map,
  kit guidance, OpenSpec changes, and roadmaps, read
  `docs/README.md`.

## Repository publication policy

Policy: balanced

<!-- BEGIN OPENSPEC GOVERNANCE KIT -->
## OpenSpec Governance Kit

For each new user message, follow the current automatic pre-model Governance
context supplied by the qualified Pi integration before answering or starting
dependent work. Establish supplies Frame Decision Rules for a fresh state;
continuation supplies those rules, one common procedure and only the current
mode's instructions. Healthy unchanged continuation needs no CGF retrieval.
Submit complete authorized fresh or modified states with
`./osgk governance.confirm-frame establish --mode "<mode>"` and, for GOVERNED,
`--target`, `--entry` and safely escaped `--provenance`; optional `--roadmap`
applies only where permitted. Ask the owner directly for unresolved decisions;
use `./osgk actions facts --fact target.catalog` for needed repository evidence,
with `--json` for material archive/conflict/source details. Facts grant no
permission. Native validation independently qualifies current target evidence.
A failure stops dependent work. If automatic context is absent, run and await
`./osgk governance.confirm-frame` as a standalone repository-root tool action
(`osgk.cmd` on Windows) before dependent work.

An exact unfinished Governance clarification may be continued for one owner
message only when trusted native ancestry proves the question and its consumption.
The model decides whether that message answers it or supersedes it. New/unrelated
requests and ended, superseded, consumed or unreconstructable questions get normal
confirmation. Without automatic delivery, only a reconstructable answer to an
unfinished confirmation continues without retrieval. Obey explicit stops, limits
and withdrawn permission immediately. Do not begin work that depends on an
unresolved confirmation decision.

Apply the [shared workflow rules](.openspec-kit/standards/workflow-rules.md)
throughout confirmation and authorized work for authority and scope, mutation
safeguards, declarations, workflow handoffs, communication and control return.

Remote-only advisory agents follow [External advisory work](.openspec-kit/standards/external-advisory.md).
Before governed OpenSpec mutation, run the [exact-version preflight](.openspec-kit/docs/openspec-integration.md#check-the-runtime-before-governed-work).
Install or upgrade only with repository-root `osgk` from a qualified canonical
checkout.
<!-- END OPENSPEC GOVERNANCE KIT -->

# OpenSpec Governance Kit

The Governance Kit helps an owner and agent plan, deliver, review, and complete
bounded project changes with one visible record of scope, authority, evidence,
and remaining decisions. The owner normally asks for an outcome; the kit
selects and continues the applicable lifecycle while stopping whenever human
authority, judgment, or acceptance is required.

The first usable product state is V0.1 and its supported source release is the
newest canonical stable annotated tag, selected automatically. Setup uses a
GitHub CLI-authenticated, immutable, bounded acquisition path and the verified
incoming repository-root `osgk` command; it requires no retained source
checkout. V0.1 is not a second version, and no package or registry identity is
required.

## Install or upgrade

Use the installed [install and upgrade
page](docs/getting-started.md) to open the canonical GitHub repository, which
owns current instructions for three supported journeys:

1. create a local Git project and install;
2. install into an existing clean Git project; or
3. upgrade a recognized current installation.

The package is not published to an npm registry. Installation and upgrade are
read-only until the utility displays an exact plan and asks you to type
`approve`. The canonical repository also owns complete qualification,
`already-current`, refusal, recovery, and predecessor-evidence guidance.

## How the agent activates the kit

The agent—not the user—classifies each requested action before looking for a
governed frame. You can describe the outcome in ordinary language.

Ordinary use of an accepted project capability is OPERATE, even when it
changes data, calls an API, sends an intended notification, or produces
output. OPERATE creates no Governance Kit phase or development mode; the
project's own authority and safety rules control.

Work that changes source, architecture, governed behavior, defining
configuration, specifications, workflows, governing policy, or deployment
contracts is BUILD/CHANGE and enters the governed lifecycle. This distinction
never grants authority. If an operation needs its contract changed, it becomes
BUILD/CHANGE before mutation.

## Use the primary owner actions

Most owner interaction centers on five actions:

1. [Roadmap Develop](../.agents/skills/osgk-roadmap-develop/SKILL.md) — shape
   strategy when one objective genuinely needs several sequenced changes.
2. [Change Initiate](../.agents/skills/osgk-change-initiate/SKILL.md) — turn one
   authorized roadmap item or standalone outcome into a complete plan.
3. [Change Execute](../.agents/skills/osgk-change-execute/SKILL.md) — implement
   and prove one stable Plan-Reviewed change.
4. [Change Review](../.agents/skills/osgk-change-review/SKILL.md) — supply
   review input, request review, or decide the Human Acceptance items presented
   after delivery is stable.
5. [Change Complete](../.agents/skills/osgk-change-complete/SKILL.md) — after
   stable review and explicit acceptance, synchronize accepted specs, archive
   the change, and apply only authorized roadmap effects.

Use a roadmap for a functional objective that needs multiple sequenced
changes. One coherent outcome can proceed as a standalone change when no
roadmap applies. When an active roadmap does apply, Change Initiate uses that
route unless you make an informed standalone decision after seeing the
relationship and consequences. Independent objectives may have independent
active roadmaps, but one change always selects one exact roadmap and item; if
more than one materially applies, the agent stops for that relationship to be
resolved.

## Let automatic and correction transitions continue

You do not normally invoke every internal transition yourself:

- Change Initiate and Change Update hand complete plans directly to Plan
  Review.
- Change Execute hands completed delivery directly to Change Review.
- Plan Review and automatic Change Review are retained gates; they assess but
  do not authorize the next mutation or infer acceptance.
- Change Update is a correction route for an existing complete plan, not a
  routine owner step.

The agent returns control when the authorized result is complete, one exact
owner decision or acceptance remains, or a concrete blocker prevents safe
progress. Findings are advice: they cannot create implementation, roadmap,
change, or external scope by themselves.

## Capture a possible Kit improvement

Ask the agent to use
[Improvement Capture](../.agents/skills/osgk-improvement-capture/SKILL.md) when
project use reveals a defect or an opportunity to improve documentation,
usability, features, or capability. It investigates proportionally, develops
evidence, research, ideas, and a recommendation conversationally, removes
sensitive information that does not belong in the packet, and reviews the
result proportionally in the same context before proposing a **packet**: one
date-free active folder containing the durable proposal and any supporting
files. It
discloses the exact local effects—creating or enhancing those named files
under `improvements/`—and requires an unambiguous instruction to capture them
before writing. Interest, deferral, or agreement to revisit is not capture
approval. Complete pre-write file content is not required, and capture never
activates roadmap or change scope. Improvement Capture never dispatches an
isolated reviewer or claims independent assurance. After writing it verifies
the packet against the reviewed approval and stops later effects on a material
mismatch. Kit submission has a separate exact draft-PR
gate. See [Develop and preserve an improvement
proposal](docs/improvement-proposals.md).

The owner guide explains the end-to-end human journey. The canonical shared
agent rules for classification, topology, privacy, capture, adoption,
disposition, cleanup, and validation live in the
[improvement-proposal standard](standards/improvement-proposals.md).

## Use focused reference material

- [Governance](GOVERNANCE.md) — frame, input classification, authority,
  lifecycle routing, declarations, stops, and handoffs.
- [Review and response](standards/review-and-response.md) — Preflight, Stage 1,
  Stage 2, review scope, corrections, proof, acceptance, and convergence.
- [Change boundaries](standards/change-boundaries.md) — minimum sufficient
  roadmap, outcome, plan, and implementation decisions.
- [Roadmaps](standards/roadmaps.md) — roadmap items, canonical state, lifecycle
  effects, and strategy corrections.
- [Operations and handoffs](standards/operations-and-handoffs.md) — overlap,
  checkpoints, records, and exact workflow handoffs.
- [Improvement proposals](standards/improvement-proposals.md) — shared packet
  classification, topology, capture, adoption, disposition, and validation.
- [OpenSpec integration](docs/openspec-integration.md) — exact runtime,
  generated versus governed workflows, structured diagnostics, and archive.
- [Governance qualification](docs/governance-qualification.md) — invoke and
  interpret the optional advisory Plan Review structural report.
- [Documentation](standards/documentation.md) and [documentation
  map](standards/documentation-map.md) — prospective understandable-document
  rules, writing, placement, relationships, and conditional fresh-reader
  checks. The [documentation management guide](docs/documentation-management.md)
  explains what readers should expect.
- [Experiment readiness](docs/experiment-readiness.md) — a plain-language
  walkthrough for a worthwhile experiment, including proportional checks,
  finite technical recovery, and when to stop.

The exact distributable payload is selected by
[`distribution.txt`](distribution.txt). Generated `openspec-*` workflows are
upstream project integration; distributable `osgk-*` workflows are Kit-owned.

# OpenSpec Governance Kit

The Governance Kit helps an owner and agent plan, deliver, review, and complete
bounded project changes with one visible record of scope, authority, evidence,
and remaining decisions. The owner normally asks for an outcome; the kit
selects and continues the applicable lifecycle while stopping whenever human
authority, judgment, or acceptance is required.

This copy is already installed in the current project.

## Choose what you need

- [Install, upgrade, or recover OSGK](docs/install-or-upgrade.md) — check every
  prerequisite, choose Codex or Pi, and follow the procedure for your target's
  current state.
- [Get started using OSGK](docs/getting-started.md) — begin governed work after
  installation.
- [Use governed branches and worktrees](docs/governed-git-lineage.md) — understand
  routine workspace mechanics, publication choices, integration, and recovery.
- [Pi package guide](pi/package/README.md) — understand the separately
  installed Pi extension and its bounded tools.

This README is an overview. The linked install-or-upgrade guide is the single
canonical user procedure and owns its commands and recovery paths.

When Paseo is the outer harness, OSGK keeps Local on the default branch and
creates or reuses one managed workspace for each governed change. It starts the
selected Codex or Pi provider in that workspace, while native Codex and Pi
operation remains unchanged when Paseo is not the outer harness. Admission is
fail-closed: the exact CLI, daemon, and active-client identity plus workspace,
provider, owner-interaction, archive, and history capabilities must be
qualified. The supported tuple is CLI/daemon/iOS
`0.8.0`/`0.8.0`/`0.8.0`; Desktop is separately qualified and remains unsupported without its own
identity and equivalent evidence. See [governed branches and
worktrees](docs/governed-git-lineage.md) for new-worktree, existing-branch,
qualified comparison-base evidence, review-isolation, read-only, roadmap,
recovery, and completion-archive behavior. OSGK's Git comparison is
authoritative; an unverifiable Paseo Changes/Commits panel is presentation
evidence only and does not invalidate a correctly admitted workspace.
Codex uses its qualified default model; Pi requires explicit
`openai-codex/gpt-5.6-sol` because the installed Pi default did not pass.
Completion retains the workspace while an active resource needs it.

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

When project use reveals a defect or improvement opportunity, ask the agent to
use [Improvement Capture](../.agents/skills/osgk-improvement-capture/SKILL.md).
The agent investigates it with you, removes sensitive information, and proposes
the exact files to preserve under `improvements/`. Nothing is written until you
explicitly approve that capture.

Capturing an improvement records the opportunity; it does not add roadmap or
change scope. Submitting it outside the repository is a separate decision. See
the [owner improvement guide](docs/improvement-proposals.md) for that journey
and the [improvement-proposal standard](standards/improvement-proposals.md) for
the complete governing rules.

## Install the Kit in another project

This installed copy is not an installation source. Use the canonical
[install-or-upgrade guide](docs/install-or-upgrade.md) to select and verify a
release bundle for another project. Do not edit installed Kit files to perform
setup or repair.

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
  checkpoints, governed Git lineage, records, and exact workflow handoffs.
- [Harness workspace adapters](standards/harness-workspaces.md) —
  version-sensitive Codex, Pi, and Paseo placement, transfer, and concurrency.
- [Improvement proposals](standards/improvement-proposals.md) — shared packet
  classification, topology, capture, adoption, disposition, and validation.
- [OpenSpec integration](docs/openspec-integration.md) — exact runtime,
  generated versus governed workflows, structured diagnostics, and archive.
- [Governance qualification](docs/governance-qualification.md) — invoke and
  interpret the optional advisory Plan Review structural report.
- [Documentation](standards/documentation.md) and [documentation
  map](standards/documentation-map.md) — prospective understandable-document
  rules, same-context rewriting, placement, and relationships. The
  [documentation management guide](docs/documentation-management.md) explains
  the authoring and assessment routes.
- [Experiment readiness](docs/experiment-readiness.md) — a plain-language
  walkthrough for a worthwhile experiment, including proportional checks,
  finite technical recovery, and when to stop.

The exact distributable payload is selected by
[`distribution.txt`](distribution.txt). Generated `openspec-*` workflows are
upstream project integration; distributable `osgk-*` workflows are Kit-owned.

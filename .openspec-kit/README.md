# OpenSpec Governance Kit

The OpenSpec Governance Kit (OSGK) helps you plan, deliver, review and complete
project changes with an AI agent. Its workflows keep requirements, scope, authority,
evidence and decisions visible throughout development.

You normally describe what you want to accomplish in ordinary language. The agent identifies the appropriate working mode, follows the applicable workflows and continues authorized work until your approval or judgment is needed.

OSGK supports roadmap planning, individual project changes, improvement capture and independent external advice.

## Approved publication and cleanup

Capture, reviewed roadmap work, installation and upgrade can use one disclosed
approval for local preparation, checks, conditional direct publication and safe
cleanup. Required-PR or unresolved policy stops without a PR fallback. Local-only
approval remains local. The agent handles routine Git bookkeeping and reports
verified publication separately from retained state. Paseo-held, still-needed or
uncertain work is not deleted. External Capture returns a complete manual
candidate to a local receiver. See the [canonical integration procedure](standards/operations-and-handoffs.md#integrate-approved-work-directly).

## What you need

The Kit uses Git and OpenSpec to maintain project records and governed changes.

**For project installation:**
- Git, Node.js 20 or newer, GitHub CLI 2.99 or newer, a compatible `tar` utility, and the project-selected OpenSpec runtime (1.14.1 in this source; older kits retain their accepted 1.8.0 route).
- A Git repository with a committed baseline and an identifiable GitHub remote.

**For automatic Governance guidance in Pi:**
- Stable Pi 0.84.4 or newer with compatible required integration interfaces.
- The project-bundled OSGK Pi extension, actually loaded from the intended Kit.
- Project trust, a compatible project protocol and successful qualification of the actual session environment.

The documented automatic-delivery qualification uses Pi through Paseo 0.8.0. Paseo is a workspace manager, not a universal prerequisite for installing or using OSGK's project files. Standalone Pi automatic delivery has not been independently qualified by the evidence at the inspected checkpoint.

These descriptions do not activate a paused or experimental candidate. Loading,
actual route qualification and any authorized activation remain separate.

Other clients may use available OSGK workflows, but that does not establish equivalent automatic confirmation or Pi session-history support.

See [Install or upgrade OSGK](docs/install-or-upgrade.md) for exact requirements, checks and setup.

## Get started

[Getting Started](docs/getting-started.md) is the main guide for using the Kit.

It explains:
- The four working modes: GOVERNED, OPERATE, DIRECT and READ-ONLY.
- The three GOVERNED target types: roadmaps, changes and improvements.
- Roadmap planning and the change lifecycle.
- How to request work, provide approvals and respond to questions.
- Automatic workflow transitions, Human Acceptance and independent external review.

You do not need to learn the internal action commands before requesting work.

## Install, upgrade or maintain

- [Pi integration: agent qualification and legacy transition](docs/pi-integration-agent.md)
- [Install or upgrade OSGK](docs/install-or-upgrade.md) — check prerequisites, install or upgrade the Kit and start Pi in the project.
- [Pi extension](pi/package/README.md) — understand automatic Governance delivery, web-free isolated Stage 1 reviews and progress guidance.
- [OpenSpec runtime journey](docs/openspec-integration.md#shared-runtime-preparation-and-invocation) — prepare the project-selected OpenSpec version, use the supported invocation route and recover from refusal. Older projects retain global 1.8.0; preparation and activation require separate authority.
- [Governed Git branches and worktrees](docs/governed-git-lineage.md) — understand change placement, workspace handoffs, publication and recovery.

Kit installation supplies the local Pi entry and compatible implementation.
It does not prove loading or automatically authorize project work, trust
changes, session replacement or publication. Legacy separately installed OSGK
selections need the controlled transition in the agent integration runbook. Optional
web tooling remains independently selected and project-owned.

## Technical references

For a deeper understanding of how OSGK works:

- [Working mode confirmation](docs/governance-confirmation.md) — how current intent and authority are assessed, validated and related to OSGK's records in Pi session history.
- [Agent action framework](docs/agent-action-runtime.md) — the shared command, action, fact, rule, rendering and effect machinery.
- [Generated action-family views](docs/action-families/README.md) — inspect current action sources and rendered instructions.
- [Frame Decision Rules](templates/agents-block.md#frame-decision-rules) — maintained mode, frame and authorized-entry definitions; root AGENTS.md carries the effective copy.
- [Shared workflow rules](standards/workflow-rules.md) — admission, permission, communication and control return.
- [Recovery](standards/recovery.md) — correct, retry and escalate when an attempt fails.
- [External Advisory](standards/external-advisory.md) — obtain independent review and planning assistance while retaining local governance authority.
- [Documentation management](docs/documentation-management.md) — understand documentation ownership and correction.
- [Declare a pre-integration check](docs/pre-integration-check.md) — guard integration with one project-declared verification command, run on the exact tree integration will produce.

This is the installed Kit's orientation guide. It is not the source repository's maintenance manual.

The exact distributable content is defined by `distribution.txt`. Projects using the Kit should not edit installed Kit-managed files directly to alter its behavior.

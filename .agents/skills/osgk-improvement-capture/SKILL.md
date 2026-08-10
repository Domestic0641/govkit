---
name: osgk-improvement-capture
description: Prepare a sanitized, issue-ready OpenSpec Governance Kit improvement packet from observed project use. Use when an owner asks to capture, report, or hand off a likely Governance Kit problem or product-learning opportunity; never use it to create an issue or mutate files without a separate exact authorization.
---

# Capture a Governance Kit improvement

## Qualify and inspect

Read the canonical [reporting guide](../../../.openspec-kit/docs/improvement-reporting.md)
and [template](../../../.openspec-kit/docs/templates/improvement-report.md).
Gather only the minimum relevant read-only evidence and classify the
observation as Governance Kit-owned or project-owned. Governance Kit ownership
requires evidence that installed Kit behavior or guidance caused the problem.
Project-owned behavior, configuration, or policy stays with the project's
current operational or lifecycle owner under
[Governance](../../../.openspec-kit/GOVERNANCE.md#4-determine-the-mode-and-current-lifecycle-owner).
Return that route and stop without a Kit packet. It does not automatically
become a future idea, roadmap item, or change.

If the evidence supports neither classification, return `unresolved`, name
the minimum safe investigation, and stop without an official Kit packet or
repository destination. Do not invent additional ownership categories merely
to force a handoff.

## Prepare the packet

Only after Governance Kit ownership is supported, apply the canonical
template. Sanitize credentials, personal data, private repository paths and
names, proprietary content, and unrelated logs. Separate observed evidence
from findings and recommendations. If decisive evidence cannot be shared
safely, state the limitation instead of claiming unsupported reproducibility.

Return:

- the likely owner and supporting evidence;
- a proposed issue title and copyable body;
- `Domestic0641/openspec-governance-kit` as the official maintenance
  repository when Governance Kit ownership is supported;
- labels only when their support is known;
- limitations and the minimum safe next investigation; and
- a manual copy route plus an available GitHub-integration route that both
  require a separate exact owner authorization before submission.

## Stop boundary

Stop after returning the preview. Do not write the packet to disk, create or
update a GitHub issue, send telemetry, modify either repository, add roadmap or
change scope, or assume credentials, integration availability, labels, or
external-write permission. If the owner later requests submission, qualify
the exact destination and previewed content as a new action.

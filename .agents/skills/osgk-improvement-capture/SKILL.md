---
name: osgk-improvement-capture
description: Prepare a sanitized, issue-ready OpenSpec Governance Kit improvement packet from observed project use. Use when an owner asks to capture, report, or hand off a likely Governance Kit problem or product-learning opportunity; never use it to create an issue or mutate files without a separate exact authorization.
---

# Capture a Governance Kit improvement

## Qualify and inspect

Read the canonical [reporting guide](../../../.openspec-kit/docs/improvement-reporting.md)
and [template](../../../.openspec-kit/docs/templates/improvement-report.md).
Classify likely ownership as consumer project, Governance Kit, OpenSpec,
harness or model, environment or tooling, or unresolved. Gather only the
minimum relevant read-only evidence. A project-local request stays with the
project and follows the lifecycle-owner map in
[Governance](../../../.openspec-kit/GOVERNANCE.md#4-determine-the-mode-and-current-lifecycle-owner);
speculative learning is not active roadmap or change scope.

## Prepare the packet

Apply the canonical template. Sanitize credentials, personal data, private
repository paths and names, proprietary content, and unrelated logs. Separate
observed evidence from findings and recommendations. If decisive evidence
cannot be shared safely, state the limitation instead of claiming unsupported
reproducibility.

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

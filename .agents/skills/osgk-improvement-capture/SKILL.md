---
name: osgk-improvement-capture
description: Investigate, brainstorm, recommend, and after exact approval preserve one proportional privacy-bounded project or Governance Kit improvement proposal without automatic lifecycle effect. Use for defects, documentation or usability problems, enhancements, feature ideas, capability opportunities, and deeper improvement exploration.
---

# Develop an improvement proposal

## Qualify and inspect

Read the canonical [human guide](../../../.openspec-kit/docs/improvement-proposals.md)
and packet [proposal](../../../.openspec-kit/docs/templates/improvement-proposal.md),
optional [detailed-evidence](../../../.openspec-kit/docs/templates/improvement-evidence.md),
and optional [support-brief](../../../.openspec-kit/docs/templates/improvement-support-brief.md)
templates, plus the planning standard's shared
[durable-content confirmation rule](../../../.openspec-kit/standards/planning-and-exploration.md#confirm-intended-durable-content-before-writing).
Also read the review standard's shared
[material review assessment](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge)
and the change-boundary standard's
[minimum-sufficiency rule](../../../.openspec-kit/standards/change-boundaries.md#choose-the-minimum-sufficient-result).
Gather only relevant read-only evidence.

Classify type as `defect`, `documentation`, `usability`, `enhancement`, or
`capability`. Classify likely ownership as `project`, `Governance Kit`, or
`unresolved`. Project behavior, configuration, policy, and product opportunity
stay with that project's owner. Installed Kit behavior, distributed guidance,
or reusable Kit capability may support Governance Kit ownership. If evidence
supports neither, return the minimum safe investigation and stop without a
packet write or invented destination.

## Investigate, relate, and recommend proportionally

Start with the actual problem or opportunity. For a narrow, well-supported
defect, provide a concise diagnosis and likely fix. For a consequential,
ambiguous, or option-rich opportunity, investigate the project, brainstorm,
compare credible approaches, surface architecture or phasing, and propose a
reasoned next step. Do not force a complex process onto a simple idea or reduce
a complex idea to a bug-ticket summary.

When deeper thinking would materially improve the proposal, compose installed
`openspec-explore` as read-only exploration. In this composition Explore may
inspect and reason but must not create an OpenSpec change or artifact, mutate
the project, or activate lifecycle scope. Preserve useful results in the
proposal or optional support brief.

Before proposing a new project packet, inspect active proposal titles,
metadata, and summaries. Load only likely related packets. When the observation
duplicates or materially strengthens one, discuss and recommend enhancing that
packet instead of creating a competitor. Otherwise explain why a separate
proposal is useful.

For a project-owned proposal, inspect the active roadmaps that could materially
apply and assess objective, audience, next usable state, boundaries,
dependencies, and overlap. Report a credible fit and recommend Roadmap Develop,
or follow that handoff only when the owner already authorized the exact
sequence. If several roadmap objectives credibly fit or the relationship is
uncertain, stop for owner or Roadmap Develop selection. Never adopt the
proposal, alter strategy, or promote scope from this assessment.

## Review, confirm, write, and verify locally

Sanitize credentials, personal data, private repository paths and identity,
proprietary content, unrelated logs, and unnecessary detail. Distinguish direct
evidence, assumptions, desired outcome, ideas, likely value, alternatives, and
recommendations. Preserve unshareable-evidence limitations instead of claiming
reproducibility.

Develop the intended `improvement.md` and optional supporting substance in
ordinary conversation. Explain the proposed evidence, desired outcome, ideas,
alternatives, recommendation, likely value, roadmap relationship, boundaries,
and unresolved points proportionally. Do not reproduce complete proposed file
content before approval.

Before asking for capture confirmation, make a distinct proportional review
pass over the developed advisory result in this presiding context. Apply the
shared material review assessment and its risk/reward comparison; do not copy
it into this workflow. Inspect every applicable evidence and assumption,
recommendation and likely value, credible alternative, cost and risk/reward,
privacy and sanitization concern, ownership, related active proposal, roadmap
fit, boundary, unresolved point, and intended packet or supporting material.

Choose depth from consequence, uncertainty, evidence strength, privacy and
transfer risk, reversibility, dependencies, credible alternatives, and the
risk/reward judgment. Use concise verification for a narrow, directly
supported, low-consequence, reversible result with no credible competitor.
Use fuller challenge for a consequential, uncertain, weakly supported,
privacy-sensitive, dependency-heavy, option-rich, or potentially
disproportionate result. Use no fixed score, checklist quota, rigor tier, or
mandatory review record.

Incorporate a supported correction only when it stays within the proposal's
intended result, boundaries, and current authority, then recheck every affected
claim. Do not expand the proposal to pursue a nonblocking opportunity. If a
material finding exposes more than one consequential option, changes the
intended result, paths, files, effects, or authority, or cannot be resolved
from available evidence and authority, present the exact owner decision and
stop before confirmation or writing.

Improvement Capture review is always context-integrated. Never dispatch an
isolated reviewer or subagent, request review from a fresh or other context,
or describe the result as independent assurance, regardless of proposal size,
novelty, consequence, or review depth. Read-only Explore may deepen the earlier
investigation, but its result is input to this same-context review and never a
review dispatch. The review creates no phase, separate artifact, lifecycle
scope, or authority.

Apply the shared durable-content confirmation rule. Label the result advisory,
identify the exact owner and
`improvements/YYYY-MM-DD-<short-description>/` path, name the intended files,
state whether the write creates or enhances a proposal, and disclose all local
effects, including one local checkpoint and its proposed
`improvement: <short description>` message. Also state that capture grants no roadmap, change, implementation, or
external authority. Stop for explicit owner approval to capture that result.

After approval, author only the agreed packet from the settled conversation.
Use one flexible `improvement.md` with as much depth as the opportunity needs.
Keep evidence inline by default. Add optional `evidence.md` only when detailed
observations or reproduction would obscure the proposal. Add optional
open-ended `support-brief.md` for extended research, brainstorming, rationale,
external recommendations, architecture, suggested phasing, alternatives,
sources, or reconsideration conditions. Report the written paths, whether the
packet was created or enhanced, the result, and any limitation. First verify
that the written paths, files, content, boundaries, and effects match the
reviewed and approved result.

If that fidelity check finds a material mismatch, stop the draft-PR route and
every other later effect. Identify the divergent paths, files, content,
boundaries, or effects; report the exact residual local state; and do not call
the packet the approved reviewed result. Reconcile only to that exact result
when the existing approval still covers the safe write. A materially different
result, path, file set, or effect requires a new exact owner decision before
another material write. After an authorized reconciliation, repeat the
fidelity check. Keep all later and remote effects stopped until that check
confirms the packet matches the reviewed and approved result.

After fidelity passes, follow Operations' approved-improvement checkpoint
contract: validate proportionally, stage only the exact packet paths, inspect
the staged names and diff, and create the disclosed `improvement:` commit
before reporting durable capture. Leave separable unrelated dirt unstaged.
Stop with the exact uncommitted state for unavailable Git or identity, failed
validation or commit, inseparable overlap, or unresolved mismatch. Every later
approved enhancement creates a new checkpoint and never amends the earlier
packet commit. Local checkpoint authority creates no branch, push, draft pull
request, merge, promotion, lifecycle scope, implementation, or external effect.

The packet remains active until an authorized workflow moves it intact to
`improvements/archive/` and adds `disposition.md` with date, authority,
disposition, and destination link. Deferral alone leaves it active.

## Governance Kit draft-PR route

For a sanitized Kit-owned packet, first return a second exact preview naming
`Domestic0641/openspec-governance-kit`, packet paths, branch, commit message,
push target, and draft-PR title/body. A separate owner authorization must name
those exact effects before any remote write. Use a fork branch and draft PR
only when direct branch permission is unavailable and that fallback is also
authorized.

Never create a GitHub Issue, push to the default branch, merge, assume
credentials or write access, or activate roadmap/change scope. Proposal
development and capture do not authorize implementation, acceptance, release,
publication, or deployment. If the exact GitHub route cannot be qualified,
return manual copy instructions and stop.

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
templates. Gather only relevant read-only evidence.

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
duplicates or materially strengthens one, preview an exact enhancement to that
packet instead of creating a competitor. Otherwise explain why a separate
proposal is useful.

For a project-owned proposal, inspect the active roadmaps that could materially
apply and assess objective, audience, next usable state, boundaries,
dependencies, and overlap. Report a credible fit and recommend Roadmap Develop,
or follow that handoff only when the owner already authorized the exact
sequence. If several roadmap objectives credibly fit or the relationship is
uncertain, stop for owner or Roadmap Develop selection. Never adopt the
proposal, alter strategy, or promote scope from this assessment.

## Preview and local write

Sanitize credentials, personal data, private repository paths and identity,
proprietary content, unrelated logs, and unnecessary detail. Distinguish direct
evidence, assumptions, desired outcome, ideas, likely value, alternatives, and
recommendations. Preserve unshareable-evidence limitations instead of claiming
reproducibility.

Draft one flexible `improvement.md` using as much depth as the opportunity
needs. Keep evidence inline by default. Add optional `evidence.md` only when
detailed observations or reproduction would obscure the proposal. Add optional
open-ended `support-brief.md` for extended research, brainstorming, rationale,
external recommendations, architecture, suggested phasing, alternatives,
sources, or reconsideration conditions.

Preview the exact owner, `improvements/YYYY-MM-DD-<short-description>/` path,
files, complete content, whether this creates or enhances a proposal, and all
effects. Stop for exact local-write approval. After approval, create or enhance
only the previewed packet. It remains active until an authorized workflow moves
it intact to `improvements/archive/` and adds `disposition.md` with date,
authority, disposition, and destination link. Deferral alone leaves it active.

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

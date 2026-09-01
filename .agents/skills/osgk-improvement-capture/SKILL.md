---
name: osgk-improvement-capture
description: Investigate, research, recommend, and after exact approval preserve one evidence-backed project or Governance Kit improvement proposal while removing sensitive information and granting no automatic lifecycle effect. Use for defects, documentation or usability problems, enhancements, feature ideas, capability opportunities, and deeper improvement exploration.
---

# Develop an improvement proposal

Follow these steps in order. The shared
[improvement-proposal standard](../../../.openspec-kit/standards/improvement-proposals.md)
owns rules used by Capture, Roadmap Develop, and Change Initiate. This skill
owns Capture's investigation, same-context review, approval, local write,
checkpoint, and optional Kit draft-PR route.

## 1. Qualify the request

- Identify the actual problem, opportunity, desired outcome, and affected
  audience.
- Gather only relevant read-only input. Do not mutate the project or create an
  OpenSpec change while developing the proposal.
- Apply the change-boundary standard's
  [minimum-sufficiency rule](../../../.openspec-kit/standards/change-boundaries.md#choose-the-minimum-sufficient-result).
- Read the packet templates only when their content is needed:
  [proposal](../../../.openspec-kit/docs/templates/improvement-proposal.md),
  optional [detailed evidence](../../../.openspec-kit/docs/templates/improvement-evidence.md),
  and optional [support brief](../../../.openspec-kit/docs/templates/improvement-support-brief.md).

## 2. Gather evidence and research

- Apply the improvement standard's
  [evidence and research rule](../../../.openspec-kit/standards/improvement-proposals.md#gather-evidence-and-research-proportionally).
- **Research, evidence, and decisions:** Before Capture develops or assesses
  claims, alternatives, evidence, or a recommendation, load and apply the shared
  [research and decision standard](../../../.openspec-kit/standards/research-and-decisions.md#research-and-decisions)
  proportionately; do not repeat its method here.
- Match depth to the opportunity:
  - for a narrow, well-supported defect, provide a concise diagnosis and likely
    fix;
  - for a consequential, ambiguous, or option-rich opportunity, investigate
    further, brainstorm, compare credible approaches, and examine architecture
    or phasing.
- **Planning and exploration:** Apply the
  [planning and exploration standard](../../../.openspec-kit/standards/planning-and-exploration.md#planning-and-exploration)
  for Capture's exploration composition and common durable-write boundary.
- **OpenSpec Explore:** When conversational investigation would materially
  improve the proposal, load and follow the
  [installed `openspec-explore` skill](../openspec-explore/SKILL.md) through the
  planning standard's
  [research, evidence, and decision composition](../../../.openspec-kit/standards/planning-and-exploration.md#apply-research-evidence-and-decision-rules-throughout-explore).
- Preserve useful research in `improvement.md` or the optional support brief.
- When sources materially shape the opportunity, preserve their role and
  influence on the premise, option set, rejection, or recommendation. Keep
  external support separate from local proof and narrow without treating
  evidence as capture, roadmap, change, or experiment authority.

## 3. Classify the proposal and owner

- Apply the shared standard's
  [classification and ownership rules](../../../.openspec-kit/standards/improvement-proposals.md#classify-the-proposal-and-likely-owner).
- Immediately after classification, apply the shared
  [owner-repository route](../../../.openspec-kit/standards/improvement-proposals.md#route-capture-to-the-owner-repository-before-writing) before naming paths, requesting write approval, or writing a new or enhanced packet.
- Apply its
  [active identity and topology rules](../../../.openspec-kit/standards/improvement-proposals.md#use-one-active-identity-and-topology) in the qualified destination.
- For Kit ownership, read `SOURCE_IDENTITY` from `.openspec-kit/bin/osgk.mjs`, require exactly `Domestic0641/openspec-governance-kit`, resolve its current default branch through the qualified GitHub route, verify the checkout remote, inspect originating and canonical repositories for the slug, and apply the shared creation-versus-enhancement zero/one/multiple candidate rules. Stop with a sanitized manual handoff on unavailable, stale, ambiguous, or conflicting identity; create no active fallback.
- Stop without a packet write or invented destination when ownership remains
  unresolved.

## 4. Check related proposals and roadmap fit

- Apply the shared
  [proposal and roadmap inspection rules](../../../.openspec-kit/standards/improvement-proposals.md#inspect-relevant-proposals-and-roadmaps).
- Recommend enhancing a duplicate or materially reinforced packet instead of
  creating a competitor.
- For a credible roadmap fit, recommend Roadmap Develop. Follow that handoff
  only when the owner already authorized the exact sequence.
- Apply the shared
  [advisory-state and non-promotion rules](../../../.openspec-kit/standards/improvement-proposals.md#preserve-advisory-state-and-non-promotion).
- Stop for owner or Roadmap Develop selection when several roadmap objectives
  credibly fit or the relationship remains uncertain.

## 5. Develop the recommendation

- Apply the shared standard's
  [packet content and sensitive-information rules](../../../.openspec-kit/standards/improvement-proposals.md#protect-sensitive-information-and-keep-packets-proportional).
- Develop `improvement.md` and any useful supporting substance in ordinary
  conversation.
- Explain evidence, limitations, desired outcome, alternatives,
  recommendation, likely value, ownership, roadmap relationship, boundaries,
  and unresolved points proportionally.
- Do not reproduce complete proposed files before approval.

## 6. Review the proposal in context

- Before asking for capture approval, make a distinct proportional quality
  pass in the current context.
- Apply the shared review standard's
  [material assessment](../../../.openspec-kit/standards/review-and-response.md#stage-1--inspect-and-challenge).
- Check Capture-specific concerns: evidence and assumptions, recommendation and
  value, alternatives and costs, sensitive information, ownership, related
  packets, roadmap fit, boundaries, unresolved points, and intended files.
- Use concise verification for a narrow result and fuller challenge when risk,
  uncertainty, dependencies, or alternatives are material.
- Correct a supported defect only when it stays within the intended result,
  boundaries, and authority, then recheck affected claims.
- Stop for one exact owner decision when a finding changes the intended result,
  paths, files, effects, or authority, or leaves consequential options open.

This review is always context-integrated:

- never dispatch an isolated reviewer or subagent;
- never request review from a fresh or other context;
- never describe the result as independent assurance; and
- treat read-only Explore as investigation input, not a review dispatch.

The review creates no phase, separate artifact, lifecycle scope, or authority.

## 7. Request exact capture approval

- Immediately before the approved advisory packet write, apply the shared
  standard's
  [capture confirmation rules](../../../.openspec-kit/standards/improvement-proposals.md#confirm-and-checkpoint-a-capture)
  and the planning standard's
  [common durable-write confirmation](../../../.openspec-kit/standards/planning-and-exploration.md#confirm-meaning-before-a-durable-write).
- Lead with evidence, limitations, recommendation, value, ownership, roadmap
  fit, and advisory status.
- State whether capture creates or enhances a packet.
- Name the exact owner, classification, date-free path, intended files, local
  effects, and proposed `improvement: <short description>` commit.
- State explicitly that capture grants no roadmap, change, implementation, or
  external authority.
- Stop for explicit owner approval before writing.

## 8. Write and verify the approved packet

- Author only the agreed packet from the settled conversation.
- Apply the shared
  [packet content rules](../../../.openspec-kit/standards/improvement-proposals.md#protect-sensitive-information-and-keep-packets-proportional).
- Report whether the packet was created or enhanced, its written paths, result,
  and limitations.
- Apply the shared
  [fidelity and external-effect rules](../../../.openspec-kit/standards/improvement-proposals.md#verify-fidelity-and-contain-external-effects).
- On a material mismatch:
  - stop every later and remote effect;
  - report divergent paths, files, content, boundaries, effects, and exact
    residual local state;
  - repair only when existing approval covers that exact safe correction; and
  - otherwise obtain a new exact decision, then repeat fidelity validation.

## 9. Create the local checkpoint

- After fidelity passes, use Operations'
  [shared checkpoint decision and procedure](../../../.openspec-kit/standards/operations-and-handoffs.md#checkpoint-one-governed-workflow-run).
- Stage only the approved packet paths and use the disclosed `improvement:`
  message.
- Stop on missing Git or identity, failed validation or commit, inseparable
  overlap, or unresolved mismatch.
- Treat each later approved enhancement as a new write and commit, not an
  amendment of the earlier packet checkpoint.
- Grant no branch, push, draft pull request, merge, promotion, lifecycle,
  implementation, or other external effect from this checkpoint.

## 10. Handle later packet state only when authorized

- Apply the shared
  [adoption and disposition rules](../../../.openspec-kit/standards/improvement-proposals.md#adopt-or-disposition-a-packet-intact)
  and [exact-source closure rule](../../../.openspec-kit/standards/improvement-proposals.md#close-and-verify-the-exact-active-source).
- Improvement Capture does not adopt or promote a packet. Deferral leaves it
  active.

## 11. Use the separate Governance Kit draft-PR gate

For a sanitized Kit-owned packet already routed to its qualified canonical intake:

- return an exact create-or-update preview naming packet paths, dedicated branch, commit message, push target, and draft-PR title and body;
- for an enhancement, require exactly one canonical packet and matching open draft PR before writing, then use a new local checkpoint and that resolved existing branch and PR; zero or multiple matches stop with a sanitized manual handoff;
- require separate owner authorization for the exact push and draft-PR create or update effects;
- when a fork is authorized, preview its owner, head repository and branch, canonical base repository and branch, and maintainer-edit setting; enabling maintainer edits requires separate exact authorization; and
- return a sanitized manual handoff and stop when canonical identity, duplicate state, or the zero/one/multiple intake-candidate result cannot be qualified.

For an already misrouted packet, require the validated canonical checkpoint, separately authorized successful push, and open draft PR before requesting separate authority for a history-preserving commit that removes only the wrong active packet. Preview any cleanup push separately. Preserve and report the last completed state when any authority is withheld or any effect fails.

Never create a GitHub Issue, push to the default branch, merge, assume
credentials or write access, or activate roadmap/change scope. Proposal
development and capture do not authorize implementation, acceptance, release,
publication, or deployment.

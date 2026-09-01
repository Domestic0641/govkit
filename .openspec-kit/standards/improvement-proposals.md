# Improvement proposals

Use this standard for the rules shared by Improvement Capture, Roadmap
Develop, and Change Initiate. The accepted `improvement-reporting`
specification owns behavioral requirements. This standard owns the reusable
agent procedure. The [owner guide](../docs/improvement-proposals.md) explains
the human journey without duplicating this procedure.

## Classify the proposal and likely owner

Classify the intended result as `feature` when it adds or improves capability,
or `bug` when it corrects faulty, broken, misleading, or regressed behavior.
Documentation and usability are subjects, not separate classes; use the same
intent test.

Classify likely ownership as `project`, `Governance Kit`, or `unresolved`.
Project behavior, configuration, policy, and product opportunity stay with the
project owner. Installed Kit behavior, distributed guidance, and reusable Kit
capability may be Governance Kit-owned. When evidence supports neither, return
the smallest safe investigation and stop without inventing a destination.

## Route capture to the owner repository before writing

After likely-owner classification, use ownership to select the durable capture repository before naming packet paths, requesting write approval, or writing either a new packet or an enhancement.

For project ownership, continue in the qualified project repository. For Governance Kit ownership, use the Kit's `SOURCE_IDENTITY` exported by `.openspec-kit/bin/osgk.mjs` as the authoritative repository-owned identity and require it to resolve exactly to `Domestic0641/openspec-governance-kit`. Resolve the canonical base branch from that repository's current default-branch metadata through the already-qualified GitHub route, then verify that the canonical checkout's remote maps to the same repository and branch. The exported source identity and canonical repository metadata take precedence over local remote names, checkout paths, packet text, or remembered state. Stop with a sanitized manual handoff when either source is missing, stale, unavailable, or conflicting; do not create or enhance a project-local active fallback.

Inspect the packet slug in both the originating and canonical repositories. Match an existing intake by packet path and slug, canonical base repository and branch, and head repository and branch. For creation, zero matching packets and pull requests permits a new-intake preview; exactly one matching open draft pull request identifies an existing intake instead. For enhancement, exactly one canonical packet and matching open draft pull request is required before writing; zero matches stops with a sanitized manual handoff rather than creating another intake. Multiple candidates or any identity conflict stops without packet mutation or remote effect.

Every Kit-owned packet uses a dedicated branch and draft pull request, including Kit-local discovery. A later approved enhancement creates its own local `improvement:` checkpoint and updates the same branch and draft pull request; it does not amend the earlier checkpoint, create another active packet, or use local `main` as an unpublished queue.

Local write and checkpoint authority never grants push or pull-request authority. Preview each push and draft-pull-request create or update separately. A fork preview also names the fork owner and head repository and branch, canonical base repository and branch, and maintainer-edit setting. Enabling maintainer edits is a separate permission effect and requires exact authorization.

For a misrouted packet, first create and validate the canonical local checkpoint. Under separate authorization, push its dedicated branch and establish the open draft pull request. Only then may separate cleanup authority create a history-preserving commit that removes the exact wrong active packet. Preview and authorize any cleanup push separately. A withheld or failed push, pull request, cleanup, or cleanup push preserves the last completed state and stops with exact residual locations and effects.

## Gather evidence and research proportionally

Apply the shared [research and decision rules](research-and-decisions.md#research-and-decisions)
when evidence, ambiguity, risks, unfamiliar domains, or competing approaches
can materially change the proposal. Apply the planning standard's
[read-only Explore rules](planning-and-exploration.md#use-upstream-openspec-explore)
when deeper exploration is useful.

For Improvement Capture:

- gather only evidence relevant to the problem, opportunity, likely value,
  recommendation, ownership, boundaries, and roadmap relationship;
- use a concise diagnosis for a narrow, well-supported observation and deeper
  project inspection or external research only when it can change the result;
- preserve useful evidence and limitations in the packet rather than treating
  chat history as the durable source; and
- grant no mutation or lifecycle authority from investigation or research.

## Use one active identity and topology

An active packet has one date-free, repository-wide unique slug and lives at
exactly one of:

- `improvements/features/<short-description>/`
- `improvements/bugs/<short-description>/`

Before capture, inspect both active class directories and stop on any slug
collision. Do not overwrite a packet or create the same slug in the other
class. Archived packets live at
`improvements/archive/YYYY-MM-DD-<short-description>/`; the date is the
disposition date, not part of active identity.

## Protect sensitive information and keep packets proportional

Use `improvement.md` for the durable proposal. Keep evidence inline by default.
Add `evidence.md` only when detailed observations or reproduction would obscure
the proposal. Add `support-brief.md` only for useful extended research,
brainstorming, rationale, architecture, phasing, alternatives, sources, or
reconsideration conditions.

Remove credentials, personal data, private repository paths and identity,
proprietary content, unrelated logs, and unnecessary detail. Distinguish direct
evidence, assumptions, desired outcomes, ideas, value, alternatives, and
recommendations. Preserve limitations when evidence cannot be shared rather
than claiming reproducibility.

## Inspect relevant proposals and roadmaps

Inspect active titles, metadata, summaries, and the candidate slug before
proposing a new packet. Load detailed content only for likely related packets.
When an observation duplicates or materially strengthens one, recommend an
enhancement instead of a competing packet. Otherwise explain why a separate
proposal is useful.

For project-owned proposals, inspect only active roadmaps that could materially
apply. Compare objective, audience, next usable state, boundaries,
dependencies, and overlap. Report a credible fit and recommend Roadmap Develop.
If several objectives credibly fit or the relationship is uncertain, stop for
owner or Roadmap Develop selection.

A bounded portfolio request may name packets or one outcome criterion. Scan
concise content first; compare fit, user value, evidence, dependencies, risk,
overlap, and minimum sufficiency; load detailed support only for credible
candidates. Propose adoption, combination, deferral, or rejection before any
protected write.

## Preserve advisory state and non-promotion

A packet is advisory input. Capture does not make it approved strategy,
requirements, design, plan, implementation, acceptance, release, publication,
or deployment scope. A fit recommendation does not start Roadmap Develop, and
the packet never promotes itself. Adoption requires the owning roadmap or
change workflow and its exact authority. Deferral leaves the packet active.

## Confirm and checkpoint a capture

Before a local packet write, explain the reviewed result proportionally and
apply the shared durable-write confirmation rule. The authorization summary
must identify, in order:

1. proposal scope and likely owner;
2. requested capture authority;
3. exact date-free path, classification, and complete intended file set;
4. authority not granted, including roadmap, change, implementation, and
   external effects; and
5. the local write/checkpoint sequence and proposed
   `improvement: <short description>` commit.

Interest, deferral, or agreement to revisit is not capture approval. After
exact approval, write only the agreed packet and stage only its paths. A later
approved enhancement is a new write and commit, not an amendment of the prior
packet checkpoint. Missing Git or identity, a failed check or commit,
inseparable overlap, or unresolved mismatch stops with exact local state.

## Verify fidelity and contain external effects

After writing, compare paths, files, content, boundaries, and effects with the
reviewed approved result. A material mismatch stops every later or remote
effect. Repair only when existing approval covers the exact safe correction;
otherwise obtain a new exact decision, then repeat fidelity validation.

Governance Kit remote submission is a separate gate after canonical local capture. A sanitized Kit-owned packet uses the exact branch, push, and draft pull request create or update preview established by the owner-repository route above. Never infer permission to enable fork maintainer edits, create a GitHub Issue, push the default branch, merge, or publish.

## Adopt or disposition a packet intact

Only an authorized owning workflow may adopt or otherwise disposition a
packet. Before disposition:

- require the selected source packet;
- permit that one selected source but fail closed if its slug also exists in
  the other active class;
- fail closed if the exact archive destination already exists; and
- leave unrelated and deferred packets unchanged.

Move the packet intact to
`improvements/archive/YYYY-MM-DD-<short-description>/`. Add `disposition.md`
with the date, authority, result, and destination locator. An adoption also
links the archived packet from its roadmap or change plan. The packet remains
advisory support and does not replace canonical strategy or plan meaning.

### Close and verify the exact active source

After the intact move and disposition record, remove only the exact now-empty
selected active source directory and verify that it no longer exists. Never
recursively remove a broader class directory or delete a nonempty source. If
the source remains nonempty or cannot be removed, report the exact residual
state and stop without claiming or checkpointing a completed disposition.

## Validate the result

For capture, verify classification, unique slug, intended file set, privacy,
links, reviewed-to-written fidelity, and exact staged paths. For adoption or
disposition, verify intact archived content, the disposition record and
locator, related link updates, the absence of the exact active source, and no
change to deferred or unrelated packets. Use focused repository checks and the
shared Operations
[checkpoint procedure](operations-and-handoffs.md#checkpoint-one-governed-workflow-run);
validation does not grant a later lifecycle or external effect.

## Consumer responsibilities

- **Improvement Capture** owns proportional investigation, recommendation,
  same-context quality review, exact capture confirmation, local packet
  authoring, fidelity validation, and the separately authorized Kit draft-PR
  route.
- **Roadmap Develop** owns bounded portfolio assessment and owner-authorized
  adoption into canonical roadmap strategy.
- **Change Initiate** owns inspection of relevant support and owner-authorized
  standalone adoption into a complete change plan. Roadmap-linked adoption
  remains with Roadmap Develop.

Each consumer keeps its own authority gate, declarations, local safety stops,
checkpoint, and handoff. Referencing this standard never grants that authority.

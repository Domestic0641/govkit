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

## Choose the repository before capture

Use likely ownership before naming a path, asking to write, or creating or enhancing a packet:

- For project ownership, use the project repository.
- For Governance Kit ownership, use the `REPOSITORY` identity in `.openspec-kit/bin/osgk-updater.mjs`. It must equal `Domestic0641/openspec-governance-kit`. Read that repository's default branch without writing, for example with `gh repo view Domestic0641/openspec-governance-kit --json defaultBranchRef`, and verify that the checkout remote matches. If no trusted read-only GitHub route is available, stop. These sources override local names, paths, packet text, and remembered state.
- If identity is missing, stale, unavailable, or conflicting, return a sanitized manual handoff and stop. Do not create a project-local fallback.

Check the slug in the originating and canonical repositories. Require exactly
one active packet for an enhancement; a new packet requires no active/archive
collision under Operations' creation-duplication procedure. Inspect existing
branch/open-intake state for exact packet, repository and head identity. Multiple,
conflicting or still-open historical intake matches stop, not automatic adoption
or deletion. Read-only PR discovery remains a safety observation, never a route.

1. In the qualified canonical checkout, inventory eligible residue through
   [Operations cleanup](operations-and-handoffs.md#assess-and-clean-integrated-residue).
   Batch exact historical release/deletion with the upcoming capture approval;
   missing release inventories only and does not block unrelated capture.
2. Preview one conditional sequence: dedicated `improvement/<slug>` branch from
   verified default B, exact packet write/fidelity checks, `improvement:` commit H,
   direct integration against caller-assessed T, publication and safe cleanup.
   State intended paths/content, new versus enhancement, repository and effects.
   The owner may approve local preparation only; do not expand that permission.
3. After approval, create or qualify the exact isolated branch/worktree and write
   only the approved packet. Enhancements preserve prior checkpoints with a new
   commit; do not amend history or queue intake on local main. If an existing
   exact branch is still needed, retain it and resolve that identity before work.
4. After fidelity/checkpoint, invoke [shared direct integration](operations-and-handoffs.md#integrate-approved-work-directly)
   with B/H, exact paths and caller-qualified `--expected-default T`. The original
   approval covers only its unchanged disclosed sequence. Policy, drift, ambiguity
   or changed meaning stops; no PR fallback or hidden second routine approval.
5. Read back the integrated packet and report publication separately from cleanup.
   Preserve privacy, fidelity, unique identity, successor history and advisory
   status. Integration does not adopt the packet or start roadmap/change work.

### Manual external capture handoff

GitHub-only or fork-only advisors return the complete sanitized candidate packet,
evidence, alternatives, recommendation, boundaries, likely owner, classification,
proposed canonical path and inspected checkpoint to a qualified local actor.
They create no repository object, ref, commit or PR. The local receiver performs
repository/identity qualification, privacy/fidelity review and the approved
sequence above. A candidate or handoff supplies no capture/effect authority.
Existing separately authorized advisory Issue transport is unchanged.

To correct a misroute, integrate the canonical packet first under its exact
approval. Only then may separately approved history-preserving cleanup remove
the wrong active copy. Cleanup publication needs its own disclosed authority.
If interrupted or declined, preserve completed state and report remaining copies;
never silently broaden repair or discard the only captured substance.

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

Before a packet write, explain the reviewed result proportionally and
apply the shared durable-write confirmation rule. The authorization summary
must identify, in order:

1. proposal scope and likely owner;
2. requested capture authority;
3. exact date-free path, classification, and complete intended file set;
4. authority not granted, including roadmap, change, implementation, and
   effects outside the disclosed sequence; and
5. the applicable write/checkpoint sequence and proposed
   `improvement: <short description>` commit.

Interest, deferral or agreement to revisit is not capture approval. The preview
includes the conditional local-write/checkpoint/integration/publication/cleanup
sequence above, or explicitly local-only preparation. No separate routine remote
approval is needed when that exact sequence was already approved. Changed scope,
meaning or relevant facts require requalification. External candidates remain
manual returns, not canonical writes.

After approval, the qualified local actor writes only agreed packet paths and
stages only those paths. Every enhancement uses a new commit. Missing Git or
identity, failed validation/commit, inseparable overlap or fidelity mismatch stops
with exact residual state. Continue into approved integration; otherwise report
the withheld publication decision without claiming an integrated result.

## Verify fidelity and contain external effects

After writing, compare paths, files, content, boundaries, and effects with the
reviewed approved result. A material mismatch stops every later or remote
effect. Repair only when existing approval covers the exact safe correction;
otherwise obtain a new exact decision, then repeat fidelity validation.

After the approved checkpoint, use the shared direct integration procedure only
inside its disclosed grant. Independently read back the default ref, exact merge
and approved packet contents. Record performed effects, publication verification,
retained cleanup and unresolved conditions. A partial result is not successful
intake and never justifies blind retry. Return the verified canonical locator
and the remaining governed adoption decision. Capture creates no GitHub Issue;
separately authorized advisory transport Issues remain return channels only.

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
  authoring, fidelity validation, and the approved conditional direct-integration sequence.
- **Roadmap Develop** owns bounded portfolio assessment and owner-authorized
  adoption into canonical roadmap strategy.
- **Change Initiate** owns inspection of relevant support and owner-authorized
  standalone adoption into a complete change plan. Roadmap-linked adoption
  remains with Roadmap Develop.

Each consumer keeps its own authority gate, declarations, local safety stops,
checkpoint, and handoff. Referencing this standard never grants that authority.

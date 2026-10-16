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

Before Capture proposes a packet, or Roadmap Develop or Change Initiate
composes a plan:

1. Scan the title and summary (opening paragraph) of every active packet in
   both class directories, plus active roadmap items and active changes.
2. Read packets in full when their meaning plausibly overlaps the observation
   or planning objective. Do not load unrelated packet detail.
3. Compare meaning, not names. Classify candidates as overlapping (the same
   problem or outcome, or one would materially strengthen the other), related
   but separate, or unrelated. Use agent judgment, not a similarity classifier.
4. Record the compared candidates and the reason for each conclusion. Capture
   uses the packet's `Related proposals and roadmap fit` section; planning
   uses its consumer's record location. Before any approved write, keep this
   comparison in the conversation, including when overlap is unclear.
5. In Capture, overlap with an active packet requires proposing an enhancement
   under [packet reconciliation](#reconcile-an-enhanced-or-partly-used-packet),
   never a competing packet. Report overlap with an active roadmap item or
   change for Roadmap Develop or that change instead of capturing a competitor.
6. If the observation clearly overlaps more than one owner (an active packet,
   roadmap item or change) and their routes conflict, name each part and its
   owner. Recommend one route with reasons and the main alternative:
   - **split:** each part goes to its owner, enhancing the packet and
     reporting the rest to Roadmap Develop or that change;
   - **consolidate:** the observation stays whole, for example Roadmap
     Develop folds the packet into the roadmap;
   - **one owner:** the whole observation goes to a single owner.

   The routing is a strategic decision. Stop for the owner or Roadmap
   Develop; write nothing.
7. If overlap is unclear, stop for the owner's decision with the comparison
   and reasoning, recommending a route when the evidence supports one; write
   nothing.

For project-owned proposals, inspect only active roadmaps that could materially
apply. Compare objective, audience, next usable state, boundaries,
dependencies, and overlap. Report a credible fit and recommend Roadmap Develop.
If several objectives credibly fit or the relationship is uncertain, stop for
owner or Roadmap Develop selection, recommending one when the evidence
supports it.

A bounded portfolio request may name packets or one outcome criterion. Scan
concise content first; compare fit, user value, evidence, dependencies, risk,
overlap, and minimum sufficiency; load detailed support only for credible
candidates. Propose adoption, combination, deferral, or rejection before any
protected write.

## Reconcile an enhanced or partly used packet

After the owning workflow has confirmed the exact rewrite, reconcile the
whole packet rather than adding an update:

1. Re-read `improvement.md` and any `evidence.md` or `support-brief.md` against
   the current repository.
2. Recheck each claim, evidence item, option and recommendation. Keep what is
   still true, correct what has changed, and remove what is obsolete or
   delivered elsewhere.
3. Integrate new substance into the existing sections where it belongs. Do
   not append a separate dated or "update" section.
4. For a partly used packet, add or update `Taken on elsewhere`: identify
   each roadmap item by a link to its roadmap anchor, or each change by its
   change identity rather than a bare active-change path that moves at
   archive. State what each took on; the rest of the packet describes only
   what remains.
5. Keep the active slug and path, and make the result read as one current
   proposal. Apply the existing [privacy rules](#protect-sensitive-information-and-keep-packets-proportional)
   and [approved-to-written fidelity and meaning-change stops](#verify-fidelity-and-contain-external-effects)
   to the whole rewrite.

## Preserve advisory state and non-promotion

A packet is advisory input. Capture does not make it approved strategy,
requirements, design, plan, implementation, acceptance, release, publication,
or deployment scope. A fit recommendation does not start Roadmap Develop, and
the packet never promotes itself. For packets named with their intended result, the owning roadmap or change
workflow's confirmed protected plan authorizes those dispositions. Deferral
leaves the packet active.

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

### Disposition packets used in planning

Roadmap Develop and Change Initiate disposition every active packet whose
substance they use, in their own planning checkpoint. The confirmed protected
plan must name each used packet and its intended result. If a proposed use was
not named, return to confirmation before writing the plan or changing the
packet. For each partly used packet, the confirmation preview summarizes what
is taken on, removed and corrected.

- **Fully used:** follow the intact archive and exact-source closure rules
  below, including `disposition.md` and the plan's archive link.
- **Partly used:** keep it active and apply
  [packet reconciliation](#reconcile-an-enhanced-or-partly-used-packet).
- **Related but not used, deferred, or unrelated:** leave it unchanged and
  record the judgment in the planning workflow's scan record.

Using a packet's substance while leaving it unchanged and active is not an
option. Before the planning work integrates, compare each used packet on the
default branch with the planning base. If it changed, stop before integration
and reconcile the packet again.

### Archive an intact packet

Only an authorized owning workflow may adopt or otherwise disposition an
entire packet. Before disposition:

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
change to deferred or unrelated packets. For a reconciled packet, verify one
current proposal with no appended update section; for partial use, also verify
`Taken on elsewhere`, working roadmap links and stable change identities.
Use focused repository checks and the
shared Operations
[checkpoint procedure](operations-and-handoffs.md#checkpoint-one-governed-workflow-run);
validation does not grant a later lifecycle or external effect.

## Consumer responsibilities

- **Improvement Capture** owns proportional investigation, recommendation,
  same-context quality review, exact capture confirmation, local packet
  authoring, fidelity validation, and the approved conditional direct-integration sequence.
- **Roadmap Develop** owns the discovery scan, its record in `review.md`, and
  dispositions for packets its confirmed roadmap uses.
- **Change Initiate** owns the discovery scan, its record in the proposal's
  origin section, and dispositions for packets its confirmed change plan
  uses. Strategy-level substance routes to Roadmap Develop.

Each consumer keeps its own authority gate, declarations, local safety stops,
checkpoint, and handoff. Referencing this standard never grants that authority.

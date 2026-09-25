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

Check the slug in the originating and canonical repositories. Match an intake by its packet path, canonical base, and head repository and branch:

- For a new packet, no packet or pull request match permits a new intake preview. One open draft pull request means an intake already exists.
- For an enhancement, require exactly one canonical active packet. Reuse exactly one matching open draft pull request when it exists. When the packet is on the canonical default branch and no matching open draft pull request exists, use a new dedicated enhancement branch and draft pull request based on the current default branch.
- Multiple or conflicting matches stop before any write or remote action.

Every Kit packet uses a dedicated branch and draft pull request, including packets found in the Kit repository. An enhancement gets a new `improvement:` commit and either updates its matching open intake or starts the new intake described above. Do not amend its earlier commit, create a duplicate packet, or use local `main` as an intake queue.

Capture approval alone never authorizes a remote action. Preview the exact packet paths and content, branch, proposed commit message, push target, pull-request create-or-update effect, title, body, and order. For a governed agent with a qualified checkout, the later remote action pushes the approved checkpoint branch non-force, then creates or updates the draft pull request. For a GitHub-only external advisor, the later remote action also creates the approved Git tree and commit and dedicated branch ref before the draft pull request. One separate exact owner Direction covers the disclosed sequence if the preview does not change. If any detail changes, stop before the remote effect and request Direction for a revised preview. For a fork, also name its owner, head repository and branch, canonical base, and maintainer-edit setting. Maintainer edits, cleanup, merge, and lifecycle effects need separate approval.

The same route may be performed by the governed Improvement Capture agent or, only under [External Advisory's bounded exception](external-advisory.md#authority-boundary), an external Improvement Capture advisor. The external advisor begins with read-only development. Before any packet write it must complete Capture's same-context review, privacy and fidelity work, current repository and duplicate qualification, exact proposed packet and effect preview, and owner capture approval. Its handoff, role, repository access, or candidate packet grants no write authority. A qualified local actor writes and checkpoints the approved packet before the separate remote preview. A GitHub-only advisor shows the complete proposed content but creates no GitHub object, ref, packet, commit, or PR after capture approval; only the separate remote Direction authorizes the sequence below. No other external workflow may use this actor exception. Use this existing intake identity and draft-PR route; do not open an Issue or create a second publication method for Improvement Capture.

### GitHub-only external intake

Before the second Direction, verify that the available API or connector can create the required Git tree and commit, create or safely advance the exact branch ref, and create or update a draft PR. Missing capability stops before any effect. Immediately before effects, recheck canonical repository identity and default base, exact packet path and new-or-enhancement identity, and the expected head of the dedicated branch. For a new intake, build an approved-path tree and `improvement:` commit from the verified default tree, then create the dedicated `improvement/<slug>` ref at that commit. For an exact-one enhancement, build from the verified matching intake head, then advance only that ref to the new commit. Require a safe non-force fast-forward from the verified parent; stale head, uncertain writer ownership, or a connector unable to establish safe ref movement stops without overwrite. Never write the default branch.

The separate exact remote Direction authorizes these preparatory Git objects as well as the branch ref, approved packet commit, non-force publication, and one draft-PR create or update. A changed packet or remote preview needs renewed Direction. Independently read back the full packet, commit, ref, and draft-PR state. On a partial or ambiguous result, inspect and report the exact residual Git objects, ref, packet, and PR state without a blind retry. The receipt remains advisory only.

To correct a misrouted packet, first commit it in the canonical checkout, then separately approve its push and open draft pull request. Only afterward may separate cleanup approval remove the wrong active copy in a history-preserving commit. Approve any cleanup push separately. If any step is withheld or fails, preserve the last completed state and report every remaining copy and completed action.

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
   external effects; and
5. the applicable write/checkpoint sequence and proposed
   `improvement: <short description>` commit.

Interest, deferral, or agreement to revisit is not capture approval. For a
GitHub-only external advisor, the preview may display the complete proposed
packet to the owner but must state that no canonical packet or checkpoint has
been written. Capture approval causes no GitHub effect. The separate remote
Direction and sequence above own every GitHub write.

For a qualified local actor, after exact approval, write only the agreed
packet and stage only its paths. A later approved enhancement is a new write
and commit, not an amendment of the prior packet checkpoint. Missing Git or
identity, a failed check or commit, inseparable overlap, or unresolved
mismatch stops with exact local state. For a Governance Kit packet, continue
from the local checkpoint to the exact remote preview and request publication
approval. A GitHub-only advisor uses the separate remote preview before
creating any GitHub object. Until the owner decides, make no remote change and
return `Approval required`, not `Complete`.

## Verify fidelity and contain external effects

After writing, compare paths, files, content, boundaries, and effects with the
reviewed approved result. A material mismatch stops every later or remote
effect. Repair only when existing approval covers the exact safe correction;
otherwise obtain a new exact decision, then repeat fidelity validation.

After canonical local capture, or after a GitHub-only capture confirmation with no write, follow the [remote authorization rules](#choose-the-repository-before-capture). Never infer permission to enable fork maintainer edits, create a GitHub Issue, push the default branch, merge, or publish.

After an authorized push and draft-PR create or update, independently read back the canonical repository, head repository and branch, exact pushed commit, base branch, PR identity and draft state, and approved packet paths and content. Report any failed or ambiguous effect with its actual residual local and remote state, including any preparatory Git objects; do not claim a successful intake from a write receipt or blindly retry. Return an advisory-only receipt naming the completed effects, verified locator, and remaining governed adoption decision. This verification applies to either eligible Capture actor and grants no merge, cleanup, roadmap, change, implementation, acceptance, release, or deployment authority.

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

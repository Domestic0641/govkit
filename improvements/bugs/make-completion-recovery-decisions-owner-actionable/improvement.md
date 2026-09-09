# Make completion recovery decisions owner-actionable

This is an advisory preserved packet. Capturing it grants no roadmap, change,
implementation, or other lifecycle authority.

- **Title:** Make completion recovery decisions owner-actionable
- **Classification:** bug
- **Likely owner:** Governance Kit
- **Status:** active

## Observation and desired outcome

Change Complete can present an owner decision primarily through internal Git
lineage notation. During completion of
`preserve-reviewed-checkpoints-and-trial-isolated-change-work`, the owner was
asked to authorize a conflict resolution using checkpoint letters and a merge
identifier. The request was technically precise but did not help the owner
understand the practical choice.

An owner-facing recovery request should lead with what failed, what the agent
proposes to preserve or change, what validation will follow, and what remains
blocked. Exact commit identities and lineage notation should remain available
in the durable technical record and concise status details, without becoming
the language the owner must decode to make the decision.

## Current evidence and limitations

The first observed instance is recorded in [evidence.md](evidence.md). The
completed Item 7 change deliberately introduced exact checkpoint and merge
identities for reliable integration and recovery. Those identities were useful
for the completion record, parent verification, and later reconstruction. The
failure was their presentation as the main explanation of the requested owner
action.

This is one direct owner observation from one completion recovery. It supports
a concrete usability defect but does not establish that every completion
handoff, every Git term, or every exact identifier is confusing. The proposal
therefore targets consequential owner decisions, not technical evidence or
internal workflow definitions generally.

## Recommendation and likely value

Correct Change Complete's owner-facing decision boundary so a recovery request:

1. states the practical failure in familiar terms;
2. explains the proposed resolution and what will be preserved;
3. states the validation and cleanup that will follow;
4. names any material risk or irreversible effect; and
5. places exact branches, commits, parent order, and internal lineage labels in
   subordinate technical details unless the owner must act on one directly.

Add focused regression examples that distinguish an actionable request from a
technically complete but notation-led request. Keep exact checkpoint identities
mandatory in durable evidence and machine-relevant integration checks.

This should reduce owner translation work without weakening recovery safety,
auditability, or Git correctness.

## Alternatives and minimum-sufficiency

Keeping the current wording preserves precision but repeats the observed
usability failure. Removing checkpoint notation everywhere would make durable
recovery evidence less reliable and would exceed the problem. Adding a
glossary would still require the owner to translate internal state before
deciding.

The smallest complete correction is a presentation rule and focused proof at
the existing Change Complete owner-decision boundary. It needs no new skill,
state model, formatter, glossary, lifecycle stage, or repository-wide rewrite.

## Related work and roadmap relationship

The completed roadmap Item 7 established the underlying lineage and recovery
mechanics. This packet reports a usability defect observed while exercising
those mechanics; it does not reopen or alter the completed change by itself.

The active `governed-change-git-lineage` feature packet concerns the broader
lineage architecture and already says users should not administer routine Git.
This bug is separate because the architecture can remain correct while its
owner-facing recovery decision is still unusable. The archived
`prevent-writing-evaluation-false-passes` packet is related evidence about
owner comprehension, but its general writing correction does not specifically
protect completion recovery decisions.

Roadmap Develop may later decide whether this defect belongs in the active CLI
preparation objective or a standalone correction. Capture makes no adoption or
sequencing decision.

## Boundaries

This proposal does not authorize a roadmap edit, OpenSpec change,
implementation, archive revision, publication, release, or modification of
completed Item 7 history. It does not remove exact identifiers from technical
records, hide material risk, weaken confirmation, automate conflict
resolution, or promise that all Git terminology can be eliminated.

## Optional supporting material

- Detailed evidence: [evidence.md](evidence.md)
- Extended support brief: none
- External sources: none; direct repository and owner evidence is sufficient

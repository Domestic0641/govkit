# Develop and preserve an improvement proposal

Use Improvement Capture when you want to investigate and preserve a possible
defect, documentation or usability problem, enhancement, or new capability
without committing it to a roadmap or change.

## What to ask for

Ask the agent to use `osgk-improvement-capture` and describe the problem or
opportunity. A clear defect may need only a short diagnosis. A complex idea can
include research, alternatives, architecture, phasing, and an open-ended
support brief. You do not need to choose `feature` or `bug`; the agent applies
the intent test and identifies whether the likely owner is the project, the
Governance Kit, or unresolved.

## What the agent does before writing

The agent gathers relevant project evidence and, when it could change the
recommendation, performs deeper or external research. It checks likely
duplicates and relevant roadmaps, removes private or unnecessary material, and
recommends whether to create a packet, enhance an existing one, investigate
further, or defer. It then makes a separate same-context quality pass.
Improvement Capture does not
dispatch an isolated reviewer or claim independent assurance.

Ownership selects the repository before any write path or approval request is named. Project-owned proposals stay in the project. New and enhanced Governance Kit-owned proposals use the Kit's recorded source identity, `Domestic0641/openspec-governance-kit`, its current default branch, a dedicated head branch, and one draft pull request—even when discovered in the Kit checkout. For a new proposal, zero matching packets and PRs permits a new-intake preview. An enhancement requires exactly one canonical packet and matching open draft PR; zero matches stops instead of creating another intake. The agent stops with a sanitized manual handoff instead of creating a local fallback when repository or packet identity is unavailable, or when duplicate, branch, or pull-request evidence is conflicting or identifies multiple candidates.

Before any write, the agent explains the reviewed recommendation and asks for
exact capture approval. The summary names the scope, owner, classification,
date-free path, complete files, local checkpoint, and what is not authorized.
Interest, deferral, or agreement to revisit is not capture approval.

## What capture creates

An approved packet lives in one location:

- `improvements/features/<short-description>/` for added or improved
  capability; or
- `improvements/bugs/<short-description>/` for faulty, broken, misleading, or
  regressed behavior.

Documentation and usability follow that intent test. The packet always uses
`improvement.md`; it may add `evidence.md` for detailed evidence and
`support-brief.md` for extended thinking. Active packet names are date-free and
unique across both classes.

After writing, the agent checks the packet against the approved result and
creates the disclosed local `improvement:` checkpoint. A material mismatch
stops later effects. A Governance Kit branch push and draft-PR create or update each need exact remote authorization. A fork preview names its head and canonical base plus the maintainer-edit setting; enabling maintainer edits is separately authorized.

If a packet was captured in the wrong repository, the canonical checkpoint, authorized push, and open draft PR come first. Removing the wrong active copy then requires separate cleanup authority and creates a history-preserving commit. Any cleanup push is previewed and authorized separately. A failed or withheld step leaves the last completed state intact and reports where each copy remains.

## What capture does not authorize

A captured proposal is advisory. It does not become strategy, a change plan,
implementation, acceptance, release, publication, or deployment scope. It
does not create a GitHub Issue, start Roadmap Develop, or select a roadmap.

## What can happen later

- **Enhance:** add approved evidence or ideas to the canonical active packet in a new local checkpoint, then separately authorize updating its existing branch and draft PR.
- **Defer:** leave the packet active and unchanged.
- **Adopt into a roadmap:** Roadmap Develop decides fit and, with exact owner
  authority, moves the intact packet to the archive, records the disposition,
  and links it from canonical strategy.
- **Adopt into a standalone change:** Change Initiate may do the same for an
  owner-authorized standalone plan. A roadmap-linked adoption stays with
  Roadmap Develop.
- **Reject or otherwise disposition:** the authorized owner workflow archives
  the intact packet with its disposition record.

Archive folders use the disposition date:
`improvements/archive/YYYY-MM-DD-<short-description>/`. A completed
disposition leaves no former active packet folder. If the exact source cannot
be removed safely, the workflow reports the residual state and does not claim
completion.

For the canonical agent rules behind classification, privacy, topology,
capture, fidelity, adoption, disposition, cleanup, and validation, see the
[improvement-proposal standard](../standards/improvement-proposals.md).

See the flexible [proposal template](templates/improvement-proposal.md), the
optional [detailed-evidence template](templates/improvement-evidence.md), and
the optional [support-brief template](templates/improvement-support-brief.md).

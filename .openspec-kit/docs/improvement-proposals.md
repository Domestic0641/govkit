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

Ownership selects the repository before capture. Project proposals stay in the project. New and enhanced Kit proposals use `Domestic0641/openspec-governance-kit`, a dedicated branch, and one draft pull request—even when found in the Kit repository. A new packet needs no existing match. An enhancement needs exactly one canonical active packet: it reuses one matching open draft pull request, or starts a new dedicated enhancement intake when no matching open draft pull request exists. Missing or conflicting facts produce a sanitized manual handoff, not a local fallback.

Before any write, the agent explains the reviewed recommendation and asks for
exact capture approval. The summary names the scope, owner, classification,
date-free path, complete proposed files, proposed checkpoint, and what is not authorized.
Interest, deferral, or agreement to revisit is not capture approval.

You may also ask an external Improvement Capture advisor to carry out this same
intake. It first develops the proposal without writing. If you want it to
capture the packet, it shows the complete proposed files, path, branch, and
`improvement:` checkpoint, says explicitly that it has written nothing, and
waits for your capture approval. If it has GitHub access only, that first
approval creates no GitHub object, branch, packet, commit, or PR. It then shows
a separate exact preview of those remote effects and asks for your publication
Direction. Only that second decision permits the approved GitHub sequence.
The advisor reads back the full result and returns an advisory-only receipt. This option
does not let the advisor write to the default branch, merge, adopt the proposal
into a roadmap or change, or skip the ordinary duplicate and privacy checks.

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

With a qualified local checkout, the agent writes and checks the packet and creates the approved local `improvement:` commit after the first decision. A GitHub-only external advisor creates that commit through GitHub only after the second decision. Until then it reports `Approval required` and has made no GitHub change.

The local agent pushes the branch, then creates or updates the draft PR. The GitHub-only advisor creates the approved Git tree and commit, safely creates or advances the dedicated branch, then creates or updates the draft PR. One exact second Direction covers the disclosed sequence if the preview does not change. If it changes, the agent stops and asks again. Fork maintainer edits, cleanup, merge, and lifecycle effects need separate approval.

For a misrouted packet, establish the canonical commit, push, and open draft PR before separately approving removal of the wrong copy. Approve a cleanup push separately. If a step fails or is declined, keep the last completed state and report every remaining copy.

## What capture does not authorize

A captured proposal is advisory. It does not become strategy, a change plan,
implementation, acceptance, release, publication, or deployment scope. It
does not create a GitHub Issue, start Roadmap Develop, or select a roadmap.

## What can happen later

- **Enhance:** commit the approved update to the canonical packet on a dedicated branch, then separately approve its branch push and either update the one matching open draft pull request or create a new one when no match exists.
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

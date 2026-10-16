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

Ownership selects the repository before capture. Project proposals stay in the
project. Kit proposals use `Domestic0641/openspec-governance-kit` and a dedicated
branch. Missing or conflicting identity stops with a sanitized manual handoff,
not a project-local fallback. Enhancements require one exact active packet and
preserve earlier checkpoints.

Before writing, the agent asks for one informed approval covering the exact
packet, local checkpoint, conditional direct integration/publication and safe
cleanup. Review and safety checks still apply. You may authorize local
preparation only. Historical leftovers are deleted only if you release the
exact inventoried candidates; missing release keeps them. Interest or agreement
to revisit is not approval, and changed scope requires a new decision.

An external GitHub-only or fork-only advisor returns the complete sanitized
candidate manually to a qualified local agent. It creates no repository object,
branch, commit or PR. The receiver checks privacy, fidelity and canonical
identity before requesting capture approval. Separately authorized advisory
Issue transport remains available as a return channel, not canonical intake.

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

The local agent writes and checks the packet, creates a new `improvement:`
checkpoint, then uses the approved direct integration sequence. You do not need
to merge on GitHub or calculate routine refs. Required-PR protection, unresolved
policy, drift or conflict stops the route without a PR fallback. Verified
publication and retained cleanup are reported separately; Paseo-held and unsafe
state remains untouched. See [Operations](../standards/operations-and-handoffs.md#integrate-approved-work-directly)
for the canonical agent procedure.

A misrouted packet is established canonically first. Separately approved cleanup
may then remove the wrong copy in history. If interrupted or declined, the agent
reports all remaining copies and preserves completed work.

## What capture does not authorize

A captured proposal is advisory. It does not become strategy, a change plan,
implementation, acceptance, release, publication, or deployment scope. It
does not create a GitHub Issue, start Roadmap Develop, or select a roadmap.

## What can happen later

- **Enhance:** approve the exact successor packet and conditional integration/
  cleanup sequence; the agent preserves prior commits and uses the same checks.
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

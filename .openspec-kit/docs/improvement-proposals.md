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
recommendation, performs deeper or external research. It compares the idea
with all active packets' titles and summaries, active roadmap items and
active changes. If it overlaps a packet, the agent proposes updating that
whole packet, not creating a competitor or appending an update. If overlap
is unclear, or the idea belongs partly to a packet and partly to a roadmap
item or change, it recommends a route (split, consolidate or one owner) and
asks you before writing, because that choice is strategic. It records the comparisons and reasons,
removes private or unnecessary material, and makes a separate same-context
quality pass. Improvement Capture does not dispatch an isolated reviewer or
claim independent assurance. The [shared standard](../standards/improvement-proposals.md#inspect-relevant-proposals-and-roadmaps)
owns the comparison and reconciliation rules.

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

- **Enhance:** approve a rewrite that integrates the new observation and
  corrects or removes stale content throughout the packet. Prior commits stay
  available; the same approval and integration checks apply.
- **Defer, or leave related support unused:** the packet stays active and
  unchanged.
- **Use in a roadmap or change plan:** Roadmap Develop and Change Initiate
  scan all active packet titles and summaries during discovery. Your plan
  confirmation names the packets used and their intended result. Fully used
  packets are archived intact with a disposition record and linked from the
  plan. Partly used packets stay active, rewritten to show what was taken on
  and what remains, checked against the current repository. Before you confirm,
  the preview states what the partial rewrite takes on, removes and corrects. These effects
  belong to that planning checkpoint, not a separate adoption decision.
- **Reject or otherwise disposition:** the authorized owner workflow archives
  the intact packet with its disposition record.

See [planning dispositions](../standards/improvement-proposals.md#disposition-packets-used-in-planning)
for the agent rules, including the stop when a used packet changes on the
default branch before integration.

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

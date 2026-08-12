# Develop and preserve an improvement proposal

Ask the agent to use `osgk-improvement-capture` when you want a thinking
partner for a defect, documentation or usability problem, enhancement, or new
capability. The agent investigates proportionally, develops ideas and a
recommendation in ordinary conversation, and checks related proposals and
possible roadmap fit. A clear bug may need only a short diagnosis and
recommended fix; a complex opportunity may include deeper exploration,
research, architecture, or suggested phasing. For deeper thinking, the agent
may compose read-only OpenSpec Explore; that exploration creates no change
artifact, project mutation, or lifecycle scope.

After developing the proposal and before asking you to approve capture, the
same agent makes a separate quality pass in the current conversation. A narrow,
well-supported, reversible proposal receives concise verification. A proposal
with consequential effects, uncertainty, weak evidence, privacy risk,
dependencies, credible alternatives, or disproportionate cost receives a
fuller challenge. The pass applies the Kit's shared material review assessment,
including whether expected value and risk reduction justify introduced risk,
implementation and routine-operation effort, maintenance burden, reversibility,
and the simplest credible complete alternative.

The pass checks the applicable evidence and assumptions, recommendation and
likely value, alternatives, costs and risks, privacy and sanitization,
ownership, related proposals, roadmap fit, boundaries, unresolved points, and
intended supporting material. The agent corrects a supported in-scope defect
and rechecks affected claims, but stops for your decision when a finding would
change the intended result, files, effects, or authority. It does not expand
the proposal for an incidental opportunity.

This review is always context-integrated: Improvement Capture never dispatches
an isolated reviewer or subagent, asks another context to review the proposal,
or claims independent assurance. Read-only Explore can inform the proposal but
cannot become its reviewer. The quality pass creates no review phase, artifact,
lifecycle scope, or authority.

The agent determines whether the likely owner is this project, the Governance
Kit, or unresolved. It removes credentials, personal data, private project
identity, proprietary content, and unrelated logs. If ownership or a claim
cannot be established safely, it returns the smallest next investigation and
does not force a destination.

Active proposals use exactly two classifications. `feature` means new or
improved capability; `bug` means correction of faulty, broken, misleading, or
regressed behavior. Documentation and usability observations follow that intent
test rather than creating more classes. Feature packets live at
`improvements/features/<short-description>/` and bug packets at
`improvements/bugs/<short-description>/`. The slug is the
`<short-description>` path segment. It must be unique across both active
directories, and capture stops on any collision.

The proposal normally includes its evidence directly. Detailed evidence may
use a separate file when that makes the proposal easier to use. An optional
open-ended support brief can hold extensive research, brainstorming, rationale,
external recommendations, architecture, phasing, alternatives, sources, or
reconsideration conditions.

Before writing, the agent explains the reviewed advisory result naturally at
the depth you need to decide. A narrow proposal can use a concise diagnosis and
recommendation; a consequential proposal explains material evidence,
assumptions, options, limitations, ownership, roadmap fit, boundaries, and
unresolved points without reproducing complete proposed files or copying the
packet template. A short authorization summary then identifies, in order, the
scope, requested authority, intended files and exact local path, authority not
granted, and requested local capture/checkpoint sequence, including the
proposed `improvement: <short description>` commit. That summary supports the
explanation; it does not replace material proposal meaning or grant authority.
The agent then asks you to approve capture. After approval it authors only that packet from
the settled reviewed conversation, checks the written paths, files, content,
boundaries, and effects against the approved result, and reports the result.
If they materially differ, it reports the exact residual local state and stops
all later and remote effects. It may repair only to the reviewed approved
result when the existing approval covers that exact safe write; otherwise it
asks for a new exact decision before writing again. Project
packets remain in that project's `improvements/` folder. Kit packets may enter
the Kit maintenance repository, `Domestic0641/openspec-governance-kit`, only
through a separately previewed and authorized branch, commit, push, and draft
pull request. Capture never creates a GitHub Issue, merges, or activates
roadmap, change, implementation, acceptance, release, or deployment scope.

The capture summary discloses the selected classification, exact date-free
path, complete intended file set, and checkpoint effect before approval. Once
fidelity and proportionate validation pass, the agent stages only the
approved packet paths and creates the disclosed local `improvement:` commit
through the same shared Operations checkpoint framework used by other writes.
Separable unrelated changes remain unstaged. A later approved enhancement gets
a new commit rather than rewriting the earlier checkpoint. Missing Git or
identity, a failed check or commit, inseparable overlap, or unresolved mismatch
stops with exact uncommitted state. Local checkpoint approval does not grant a
branch, push, draft pull request, promotion, lifecycle, or external effect.

A proposal is input to a later owner decision; it does not select a roadmap or
change workflow. When it fits an active roadmap objective, the agent recommends
Roadmap Develop or follows an exact handoff sequence you already authorized. A
fit recommendation alone never starts Roadmap Develop. When several objectives
credibly fit, it stops for selection. It never promotes itself.

An authorized disposition moves the packet intact to
`improvements/archive/YYYY-MM-DD-<short-description>/`; that date is the
disposition date, not an active capture identity. The workflow adds
`disposition.md`. The selected source packet is expected to exist; disposition
stops if the same slug also exists in the other active class or if the exact
archive destination already exists. After the intact move and disposition
record, the workflow removes the exact now-empty selected source directory and
verifies that it no longer exists. A nonempty or undeletable source directory
is residual state: report it and stop without claiming or checkpointing a
completed disposition.
Existing archived packets remain historical records.

See the flexible [proposal template](templates/improvement-proposal.md), the
optional [detailed-evidence template](templates/improvement-evidence.md), and
the optional open-ended [support-brief template](templates/improvement-support-brief.md).

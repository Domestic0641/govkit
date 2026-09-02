## Context

See [proposal.md](proposal.md) for motivation and the delta specifications for the required behavior. The current Capture procedure already separates local and remote authority and already owns the remote preview; the defect is the handoff between those existing steps and inconsistent wording about whether the ordered remote effects need one or multiple approvals.

The source improvement packet at commit `368a1cc21db038e051a1efceb3555fb7273ceaab` is advisory evidence, not the plan's authority or canonical meaning. This change leaves its unmerged intake route unchanged and claims no adoption or disposition.

## Goals / Non-Goals

**Goals:**

- Close the handoff gap using the existing Capture and remote-preview procedure.
- Make the two owner decisions and the truthful terminal state explicit.
- Keep proof limited to the closest existing deterministic contract tests.

**Non-Goals:**

- No new runtime state, command, configuration, publication abstraction, or approval framework.
- No redesign of repository qualification, branch selection, fork fallback, pull-request content, cleanup, or merge controls.
- No automated remote GitHub effect in plan validation or ordinary tests.

## Decisions

### Treat the checkpoint as an intermediate procedural state

The Capture skill will continue directly from its existing local-checkpoint step to its existing draft-PR gate for Governance Kit packets. If publication authority is absent, the same run returns the complete preview with `Approval required`.

Alternative: add a new durable state marker or continuation record. Rejected because the commit, branch, preview inputs, and governance footer already carry the necessary facts; another state surface would add maintenance without improving the owner decision.

### Authorize the unchanged ordered remote sequence as one exact effect set

The preview will disclose the push and draft-pull-request create-or-update effects and their order. One exact approval can authorize that whole unchanged sequence. Any changed detail stops for a revised preview, while maintainer edits, cleanup, merge, and lifecycle effects remain separately governed.

Alternative: require separate owner messages for push and draft-PR mutation. Rejected because both effects form the already disclosed publication sequence and splitting them adds a round trip without reducing uncertainty or authority.

### Edit only canonical owners and direct human guidance

Implementation will update the two accepted requirement blocks, the shared improvement-proposal standard, the Capture skill, and the owner guide. It will extend the existing focused tests that already inspect these contracts.

Alternative: add a shared publication workflow or helper. Rejected because only one existing handoff is defective and the current mechanisms are sufficient.

### Use focused deterministic evidence

The nearest static and contract tests can faithfully establish required wording, step order, approval boundaries, and terminal-state behavior. No fixture system, remote repository, scorer, controlled experiment, or new validation tool is justified.

## Risks / Trade-offs

- **[Duplicated wording drifts across owners]** → Keep normative behavior in accepted specifications, shared procedure in the standard, task sequencing in the skill, and concise journey guidance in the owner document; focused tests check their required alignment.
- **[One approval is interpreted too broadly]** → Bind it to the exact unchanged preview and ordered push/create-or-update sequence; retain every named separate gate.
- **[A textual test overstates runtime proof]** → Label focused checks as contract evidence and reserve the owner-visible journey decision for Human Acceptance after independent review.

## Migration Plan

This is a backward-compatible procedural correction. Apply the specification, procedure, skill, guide, and focused-test edits in one governed execution. Before acceptance, rollback is ordinary Git restoration to the reviewed plan base; there is no persisted runtime state or external migration.

## Documentation Plan

### Capture procedure and owner journey

- **Scope element:** The post-checkpoint continuation, exact remote approval boundary, and terminal handoff for Governance Kit packets.
- **Audience and lasting need:** Agents need the canonical procedure and owners need to understand the two-decision journey and exact remaining action.
- **Document and location:** `.openspec-kit/standards/improvement-proposals.md`, `.agents/skills/osgk-improvement-capture/SKILL.md`, and `.openspec-kit/docs/improvement-proposals.md`.
- **Action:** UPDATE.
- **References to update:** Keep the skill's link to the shared procedure and the guide's distinction between local capture and remote publication accurate; no new entry point is needed.
- **Proof:** Focused existing documentation and workflow contract tests plus an in-context writing evaluation of the changed guidance.

### Other documentation

- **Scope element:** General Governance, setup, release, and architecture documentation.
- **Audience and lasting need:** No enduring knowledge changes outside the Capture journey.
- **Document and location:** Existing unaffected documents.
- **Action:** NONE — the correction neither changes lifecycle routing nor introduces an architecture or operational interface.
- **References to update:** None.
- **Proof:** Changed-path and link inspection confirms no new navigation obligation.

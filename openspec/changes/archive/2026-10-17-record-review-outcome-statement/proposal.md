# Proposal

## Why

Completion needs a trustworthy record that Change Review ran and what it
found, not another success judgment or duplicate acceptance entry. The first
delivery added a separate outcome statement but left Completion interpreting
Review's outcome and stopping over which file held an accepted result.

## What Changes

- Review records that it ran, the delivery checkpoint and its finding once in
  an existing change-local record. Other records may point to that source;
  no second outcome-success statement or new record format is required.
- Completion checks that the review record exists and covers the current
  delivery. It does not repeat Review, infer success or reinterpret its finding.
- When Review reports blockers, Completion explains those findings and risks,
  recommends their resolution and asks whether the owner wants to complete
  regardless. Only an explicit decision permits that exception; record it as
  an override, never a passing review or proof that the outcome was achieved.
- Acceptance results likewise have one authoritative entry; an evidence link
  may identify that entry instead of duplicating it.
- Reconcile the Review and Complete skills and directly conflicting shared
  guidance. Preserve unrelated validation, task, archive, Git, authority,
  publication, security and platform safeguards.

## Confirmed outcome

Review leaves one checkpoint-bound record of its execution and finding.
Completion uses that record without another success judgment, and the owner
can decide whether to proceed despite Review's recorded blockers after clear
advice and a recommendation to resolve them.

## Non-goals

- Automatically completing after a negative review or treating silence as consent.
- Describing an override as success, changing Review's substantive judgment,
  or weakening Review's ordinary acceptance-readiness criteria.
- Bypassing platform safeguards, failed archive operations, Git safety,
  publication authority or other independently applicable guards.
- A new validator, mandatory template, acceptance file, registry or runtime.
- Repairing another change, modifying roadmap strategy, or remote actions.

## Origin

- Standalone owner objective. The owner asked for a permanent fix after the
  `harden-release-command` completion stop and explicitly approved the
  standalone route after disclosure. The nearest roadmap ("owner-configured
  models toward automated lifecycle handoffs", item 4 on transitions that stop
  on blockers) is not changed: no status, link, order, or dependency effect.
- Improvement packet scan: `improvements/bugs/resume-completion-after-unrehearsed-archive`
  concerns archive-result recovery and is unrelated. The feature packets
  (`add-bounded-cheap-classifier`, `cross-platform-line-endings`,
  `documentation-family-authoring-in-planning`,
  `optimize-harness-context-compaction`,
  `windows-paseo-workspaces-and-session-handoffs`) are unrelated. No packet is
  used or dispositioned.
- Confirmation: owner "approved." on the planning-meaning preview in the source
  session `01a1473b-a1c1-70b7-9707-6cf9bb4861e8`, then "update it and go ahead"
  for provisioning and launch.

## Owner-approved revision

After the completion stop at `0a9ea291`, the owner rejected duplicate success
records and clarified that Completion needs the record that Review ran, not
its own interpretation of Review's finding. For blockers, the owner directed:
"It should advise the user , and recommend resolution , but ask if they want
to proceed w completion regardless". The owner answered "Yes" to revising
this plan, removing duplicate recording and reopening planning and review.
This supersedes the original non-goal that Change Complete stays unchanged.
It authorizes planning only; previous acceptance does not accept revised delivery.

## Capabilities

### Modified Capabilities

- `change-review`: record execution and finding once; reference authoritative
  acceptance entries instead of requiring duplicates.
- `change-completion`: record-based review admission and an explicit owner
  decision on recorded blockers, without reassessing Review.

## Evidence and Acceptance Plan

`design.md`, "Evidence and Acceptance Plan", owns AE-1 (strict validation and
whitespace), AE-2 (qualified suite-result reuse), AE-3 (independent procedural
trace) and renewed HA-1 (owner satisfaction after revised-delivery review).
Those stable labels are preserved; old results are not revised-delivery proof.

## Impact

- `.agents/skills/osgk-change-review/SKILL.md` and
  `.agents/skills/osgk-change-complete/SKILL.md`.
- Directly conflicting passages in shared review, evidence, planning and
  operations guidance; see the Documentation Plan in `design.md`.
- Accepted `change-review` and `change-completion` specifications at eventual
  archive. No accepted specifications change during this planning correction.

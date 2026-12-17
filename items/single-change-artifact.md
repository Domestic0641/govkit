# Collapse active item and plan into one progressive change artifact

## Why
Active changes split intent, approval essays, and plans across separate drafts and branches, causing duplicate authoring and cross-file synchronization errors (`plan-invalid`, stale item/plan mismatches). Stateless mechanical gates need independent section hashes on a single progressive artifact.

## Contributes to
- planning: keeps active intent, plan, and delivery together in one progressive `change.md` while keeping queued ideas lightweight.
- owner-approvals: verifies approvals against independent section hashes (`# Intent`, `# Plan`, `# Delivery`) and drops hand-written essay sections from the approval record.
- records: removes duplicate authoring across `items/`, `governance-ledger.approval.md`, and `plan.md`.
- kit-text: shrinks record templates as duplicate sections are removed.
- Objective: lowers Cost and Owner's time and lays the section-hashing foundation for stateless gates.

## What changes
- Active changes use one progressive `change.md` with `# Intent`, `# Plan`, and `# Delivery` sections instead of separate `item.<id>.md` and `plan.md` drafts; queued/unstarted ideas stay lightweight until pulled.
- Each top-level section of `change.md` is hashed independently so editing `# Plan` or `# Delivery` leaves the `# Intent` hash intact, while editing `# Intent` invalidates intent approval for a targeted re-check.
- `governance-ledger.approval.md` drops its hand-written essay sections (`How it was worked out`, `Research relied on`, `Capabilities and overlaps`, `Why these items`, `What comes next`, `Follow-ups read`), keeping only metadata, owner words, and section hashes; task `Verify:` and `Where:` fields are preserved.
- `change.md` defines an explicit above-the-line vs. below-the-line boundary: the owner is shown and approves only above-the-line content (`# Intent`: outcome, `You will see`, `Not included`, requirement deltas, ratings/projected gates, always-ask actions; `# Plan` when stopping: `Ask:` decisions, short summary, `Simpler alternatives considered`, key risks, `owner`-confirmed scenarios, always-ask actions; `# Delivery`: diff summary, proof results, `owner`-confirmed scenarios), while `Parts affected`, `Tasks`, `### Tests`/`### Documentation` tables, research citations, and unrelated follow-ups stay below the line (committed and hash-tracked for reviewers/workers, shown to the owner only on request).
- Ordering recommendations in Phase 1 are composed from item dependency data rather than a hand-written essay.

## Why this is the least
Collapsing the active change artifact and removing approval essays establishes the single data model and independent section hashing that stateless mechanical gates depend on, without altering gate routing or session spawning yet.

## You will see
- Pulling an active change creates one `change.md` with `# Intent`, `# Plan`, and `# Delivery` sections instead of separate item and plan draft files.
- Editing `# Plan` does not invalidate the recorded `# Intent` hash, while editing `# Intent` triggers a targeted intent re-check naming `# Intent`.
- `governance-ledger.approval.md` records only metadata, owner words, and section hashes with no hand-written essay sections, and owner asks show only above-the-line content (keeping `Parts affected`, `Tasks`, test/doc tables, and unrelated follow-ups below the line unless requested).

## Not included
- Replacing the four named paths with stateless mechanical gates or adding `govkit advance` (covered by `mechanical-gates-and-advance`).
- Changing planner session spawning or read limits (covered by `unified-planner-and-fast-execution`).
- Changing the testing standard's in-task red verification rule (no separate test-first commit rule exists).
- Modifying queued item `wanted-items-compatible` (kept untouched on the queue).

## Depends on
- slim-ceremony-and-triage: settles removed item/ask boilerplate and review templates before collapsing the active artifact.

## Capability: planning
### Changed requirements
#### Requirement: The owner is told what can be done next (R3)
When what is wanted has been worked out, the owner is shown the order the items can go in and a recommendation of which to do first, composed from item dependency data rather than a hand-written essay.

##### Scenario: Items that depend on others
- WHEN an item is written
- THEN it names each item it depends on and why, or says that it depends on none

##### Scenario: The recommendation
- WHEN the items are put to the owner
- THEN the command composes the order and next-item recommendation from the items' dependencies and priority, and the owner's choice is recorded

#### Requirement: A plan is only a draft until the owner approves it (R8)
Active changes live in one progressive `change.md` (`# Intent`, `# Plan`, `# Delivery`) while queued ideas stay lightweight; until the owner's yes that the work calls for, nothing is built or merged, so a no costs nothing to undo.

##### Scenario: A plan is being drafted
- WHEN an active change is being drafted in `change.md` and the owner has not yet given the yes the work calls for
- THEN nothing is built and nothing is merged; what exists is the progressive `change.md` artifact (with `# Intent`, and `# Plan` once unlocked, preserving task `Verify:` and `Where:` fields) and, where the kit has made the change's place, its branch

##### Scenario: Queued ideas stay lightweight
- WHEN an idea is queued for later work rather than started now
- THEN it is stored as a lightweight queued item without pre-generated `# Plan` or `# Tasks` sections

##### Scenario: The owner says no
- WHEN the owner does not approve the change
- THEN the `change.md` draft is deleted, and the change's branch with it where one was made

## Capability: owner-approvals
### Changed requirements
#### Requirement: What is recorded as approved is what was shown (R6)
An owner's approval is recorded only when the relevant `change.md` section hashes (`# Intent`, `# Plan`, `# Delivery`) and approval metadata are unchanged since the check run before the owner was asked, and the approval record holds only metadata, owner words, and section hashes without hand-written essay sections.

##### Scenario: The check passes
- WHEN the check passes
- THEN it prints the approval's summary as the text to put to the owner and records the hashes of the checked `change.md` sections

##### Scenario: A draft or approval changed after the check
- WHEN a checked `change.md` section or the approval changed after the last check
- THEN the owner route refuses, names which section changed, and says to check again and show the owner the changed text

##### Scenario: Editing another section does not invalidate an approved section
- WHEN `# Plan` or `# Delivery` is edited without changing `# Intent`
- THEN the `# Intent` section hash remains valid and no intent re-approval is triggered

##### Scenario: No check before the owner route
- WHEN no check was run before the owner route
- THEN the owner route refuses and says to check first

##### Scenario: Nothing changed since the check
- WHEN the checked section hashes are unchanged since the last check
- THEN the approval is recorded with the owner's words, section hashes, and the time the check ran, and nothing else is written after the answer

##### Scenario: Above the line vs below the line
- WHEN the kit composes an owner ask from `change.md`
- THEN it shows only above-the-line owner content (intent outcome, Definition of Done, `Not included`, requirement deltas, `Ask:` decisions, `Simpler alternatives considered`, key risks, `owner`-confirmed scenarios, always-ask actions, and delivery diff/proof summary) while keeping `Parts affected`, `Tasks`, test/doc tables, research citations, and unrelated follow-ups below the line (committed and hash-tracked, shown only on request)

##### Scenario: A different next step chosen
- WHEN the owner chooses a next step other than the one the approval recommends
- THEN the route taken records the owner's choice and the approval is not rewritten

## Capability: records
No requirement changes: R1–R3 already govern committed records and command form checks; collapsing active drafts into `change.md` and dropping essay sections from `governance-ledger.approval.md` updates the record layouts under those existing rules.

## Capability: kit-text
No requirement changes: removing duplicate template sections lowers existing limits under R2 and R3.

## Follow-ups taken up
- a-wanted-item-is-the-first-section-of-it-20261207
- keep-execution-exceptions-and-approval-s-20261217
- completion-s-record-can-say-follow-ups-r-20261207
- the-ask-to-accept-a-change-is-written-by-20261209
- a-one-word-yes-is-recorded-with-a-long-a-20261207

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: intent approved
- date: 2026-12-17
- session: 9876f297-0e80-4367-a1bf-15856cd4f39d
- authority: Okay, that's approved.
- base: 9d44ad349aaa7c1274d3eb73aaf0d3d30851c55a
- summary: Collapse active item and plan into one progressive change artifact
- status: wanted
- note:

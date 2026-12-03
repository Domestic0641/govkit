# Change ledger · change testing-standard · `openspec/changes/testing-standard/ledger.md`

---

# 1 · origin · change.propose / pending

entry: 1
kind: origin
record: change-ledger
change: testing-standard
action: change.propose
route: meaning written
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the approved proposal and design of the change
purpose: record the change as underway
authority: Approve .
base: c3997667f84d321c6e5c30de147ad6b547849e03
summary: change testing-standard begins
idea: coding-and-testing-standards
item: 1
planning-only: none

## Idea
coding-and-testing-standards at `ideas` commit c3997667f: intent version 1 (idea.md version 1), research entries 1 to 16, sequence version 3 (idea.md version 3).

## Roadmap item
Item 1, Testing standard and ladder, of the sequence version 3 at `ideas` commit c3997667f. Dependency met: action-framework item 9, Fewer mechanical steps, is delivered (change fewer-mechanical-steps, archived). It runs alongside action-framework item 10 (change decision-point-tests), approved in action-framework sequence version 13 ("We can start the testing standard as we continue with item 10"). The item's open questions are settled in the design: three adoption levels with entry criteria in place of four rungs; no shipped reference adapters, each project's guide states how its runner meets each practice; the independent-test rule is satisfied by naming guarding tests in the plan and committing them in their own task before the code. The owner narrowed the item's scope at the proposal stop: no plain scope label ("Approve ."). Inherited constraints: proportional and tool-neutral; numbers stay each project's own; extends spec test-suite-contract; out: whole-project coverage targets, mandated TDD. Predecessor evidence: item 2's change kit-checks-within-limits (archived). The sequence has no review entry beyond the owner's approval.
Planning only: none

---

# 2 · review · change.write / pending

entry: 2
kind: review
record: change-ledger
change: testing-standard
action: change.write
route: findings
date: 2026-12-03
session: 809e7599-7100-4e41-a9e3-ceb7a8152137
source: the plan drafts against the approved proposal and design at bd152b2ce
purpose: check that the approved meaning can be planned as written
authority: none needed
base: 519f6625584fc62778274dc18dfb20bb15b83d9f
summary: the frozen Test obligations section needs a change.propose instruction and a grace period that the approved meaning lacks
subject: proposal and design
coverage: new
rigor: Focused
result: open
execution-approved: held
acceptance-invalidated: none
of: change › proposal and design at bd152b2ce

## Coverage and rigor
Focused, new: first planning of the change. Read the proposal, the design and the spec delta at the approval commit bd152b2ce, the change.propose and change.write cards, `.openspec-kit/bin/lib/readiness.mjs` (check 2), the drafts in `drafts/` (rule, hooks, testing guide), and decision-point-tests' draft edits for overlap. No tasks are written yet: they depend on the two lines below.

## Isolation
none: a self-check of change.write.

## Lines

### meaning-still-holds · who writes the Test obligations section
of: change › proposal and design at bd152b2ce
- **Step and product**: design decisions 4 and 5; spec requirement "Every plan has a Test obligations section".
- **Claim**: decision 4 makes plan readiness refuse a design with no `## Test obligations` section, and says the section is written at change.propose as part of the approved meaning. Readiness check 2 freezes the whole design at the approval commit except its Execution direction section (`readiness.mjs` line 127). But decision 5 puts hooks on three cards only (change.write, review.planning, review.delivery), and no card tells change.propose to write the section. A new change would reach change.write with no section and no way to add one there, so its plan could never pass readiness.
- **Evidence**: `.openspec-kit/bin/lib/readiness.mjs` lines 122 to 132; change.propose step `write-meaning`, "then write the proposal and the design whole" (`framework.md` line 604); design decision 5.
- **Smallest remedy**: a fourth, one-clause hook on change.propose's `write-meaning` list of the design's contents: "a `## Test obligations` section as rule `verification.testing-standard` says" (draft H1 in `drafts/hooks-draft.md`). Alternative: exempt the section from the freeze, as the Execution direction section is, and have change.write write it; this makes the obligations plan detail rather than approved meaning, against decision 4. Recommended: the fourth hook.
- **Affected surface**: design decision 5 (three cards become four) and the proposal's hook count.
- **Result**: open.

### meaning-still-holds · changes approved before the rule
of: change › proposal and design at bd152b2ce
- **Step and product**: design decision 4; spec requirement "Every plan has a Test obligations section", its scenarios.
- **Claim**: the readiness check as specified applies to every plan. Changes approved before the rule (decision-point-tests, kit-upgrade-and-release-bundle and any other active change) have frozen designs with no such section, so any later plan correction of theirs would be refused. The rule's own Large practice 4 asks a tightening check to give changes under way a grace period; the approved meaning gives none.
- **Evidence**: readiness check 2 (above); `./osgk active-changes`; the spec delta's requirement text, which says "every change's design".
- **Smallest remedy**: the check applies only to a change whose approval commit's `framework.md` holds rule `verification.testing-standard`; the spec requirement and the readiness wording (draft H3) say so.
- **Affected surface**: design decision 4 and the spec delta requirement "Every plan has a Test obligations section".
- **Result**: open.

## Limitations
The drafts are the planner's first drafts. Fable has not yet written the final wording, and no tasks or trace table are written: those depend on the two open lines.

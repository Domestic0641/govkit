<!-- Drafted new by the execute workflow (S2, change draft-execute-workflow, 2026-11-09; held item H-T3 of history/adopted-drafts/execute.mapping.md). The tasks entry of the `change` item is OpenSpec's artifact (Template: `openspec: tasks`); this file is the kit's overlay for that artifact: the sections change.write fills inside OpenSpec's format, with the Documentation section HANDOFF §c item 43 (b) and the documentation-family packet (design task D2) name. The path under templates/change/ is this sitting's choice, shared with C1, which owns the template work. Replace each instruction line with the content; keep OpenSpec's checkbox syntax, which `openspec instructions apply --json` reads for `plan.progress`. -->

# Tasks

<!-- One line on where the tasks come from: the design at its approval commit. Each numbered group is named for a checkable working result or a necessary prerequisite, never an activity; groups are not gates. Each checkbox owns one small, independently completable and verifiable result, sized for one worker session, with its inputs, dependencies and proof stated on it. A ticked task is never edited or removed. -->

## Tests

<!-- Rule `verification.testing-standard`, at the project's level. -->

- **Tests that prove it works**: <each test that proves what the change promises: the promise, the test and its size (and why, when it is not small), and the task that commits it, which comes before the task that changes the code it proves; for a bug fix, the test that fails on the old code; for a promise with no test, the reason, such as the other method that proves it. Not the executor's tests of other new behaviour, which it adds while writing the code>
- **Large tests**: <each large test, as `Large test: <path>`, with why no smaller test proves its claim and who runs it before the delivery review; or none>
- **For the owner's decision**: <each decision the rule keeps for the owner ("What the owner decides") that the change needs, with its measurement and where the approved design holds it; or none>

<When the plan names no test, no large test and no decision for the owner, the section is one line instead: `None: <the reason>`.>

## 1. <working result or prerequisite>

- [ ] 1.1 <one concrete responsibility and its target; the deliverable; the simplest faithful check and its expected result, or an exact local design or evidence reference; the important preserved behaviour, boundaries and exclusions. Proof: <the planned check or observation and its expected result>. Proof after: <only when the proof waits for a later action, naming it>. Depends on: <none, or the task numbers>. Independent: <yes when it can run in parallel with its neighbours>. Isolated: <yes when it must run in a fresh worker; optional>. Owner observes: <done item n, when the owner observes that done item of the intent rather than a check this task's Proof names; plan-readiness requires every numbered done item to be named as `done item <n>` in a Proof: or here>>
- [ ] 1.2 <for a task that runs on another host or environment, an earlier task inside the effect envelope prepares what the host needs; name the envelope entry and the recovery terms the task runs under>

## 2. <next working result>

- [ ] 2.1 <a task that depends on a deferred design open question names it and answers it within the approved meaning, recording the answer in its evidence>

## Documentation

<!-- Every documentation action the plan's documentation decision names that is not none, with its proof, is a task here; there is no generic "update the documentation" task, and a small local edit with no reusable-content relationship stays lightweight. Each task names the document and its reader, the draft it applies (`change › drafts`, the draft's location) and whether it is a complete replacement, a section replacement or a supporting draft; the governing portion, the protected content and boundaries; the permitted mechanical or editorial adaptation; the treatment chosen for each directly affected consumer (canonical reference only; local action and consequence; a necessary pre-action condition; audience-specific orientation; a synchronized copy with its reason); the conditions that return it to planning or review; and its delivery proof. For a material documentation result the task makes the intended result and relationship shape clear enough to assess before delivery. -->

- [ ] D.1 <document and section; reader and what they must do; the draft applied (`drafts/<target path>`, complete replacement | section replacement | supporting draft); protected content and boundaries; permitted adaptation; consumers and their treatments; return conditions. Proof: <the check of the applied text against the draft and of each referring document against its treatment, and the project's documentation build or link check where one exists; the draft as written passes this proof>>
- [ ] D.2 <a consumer document whose treatment is a thin reference: the link and the context the reader needs there, keeping every condition they must know before acting. Proof: <the deletion challenge: deleting copied shared content and keeping the canonical reference plus the justified local material loses no necessary action, constraint, navigation or understanding>>

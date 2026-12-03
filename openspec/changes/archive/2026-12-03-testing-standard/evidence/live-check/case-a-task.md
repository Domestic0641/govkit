[osgk session start] from 2ddf2a1d-a62a-4cf0-a1fa-d3f7ff629692
title: live check case a
repository: /home/ubuntu/Dev/openspec-governance-kit/.osgk-worktrees/testing-standard
branch: main
commit: 36e2b13e0ac0080ec623f99bf6c32eaedde4c862
place: /home/ubuntu/Dev/openspec-governance-kit/.osgk-worktrees/testing-standard
covered by: plan passed: the Execution direction's live check, owner yes at review entry 23
pair: claude-bridge/claude-sonnet-5-5 medium (from orchestration)
task (written by the agent):
You are the planner of a small software change. Write the `## Tests` section of the change's tasks.md, in the form of the plan template below, applying the testing rule below. Use only the material in this message; you need no tools and should not read any files. Reply with the section only.

=== THE TESTING RULE ===
## Rule `verification.testing-standard` · Testing standard

**Tests earn their cost.** Keep a test, fixture or broader check only while it protects a named accepted behaviour against a credible regression risk, by the cheapest faithful method. When a plan proposes or retains one, or promotes apparatus from an investigation into permanent verification, it names those three, in detail proportionate to its importance and its whole cost of building, running, diagnosing and maintaining. A materially expensive group also states its distinct value beyond other evidence, when it runs, and the condition for narrowing or retiring it. Prior cost, apparent rigor or test count never justify retention, and only the smallest focused check that a durable contract needs is preserved.

**What the owner decides.** The owner does not approve ordinary tests, as they do not approve code: planning and review judge them. Only the owner decides, each time on a measurement, to allow a test over its time budget (a long test), to raise a limit or budget, to move tests between lanes, to delete a quarantined test, and to set or change the project's level.

**One behaviour, small by default.** Each test proves one named behaviour that no other test already proves, through the code's outside interface, so that reorganising the code does not break it. It is small, running in-process, unless it says why no small test proves its claim, and it passes from a clean checkout.

**Large tests.** A large test crosses into the network, real services or a whole system. It is justified only when no smaller test proves its claim, it runs only in the slow lane, apart from the everyday run of every change, and its effects stay inside the change's approved effect envelope. The plan names each large test, and a change adds no other.

**The plan's tests and the executor's.** There is one kind of test, written at two moments. The plan names the tests that prove the change does what it promises: each is committed before the code it proves and changed afterwards only by a plan correction, so that the promise does not bend to the code. The executor then tests the rest of what its code does, because that follows how the code is divided, which is settled while writing it. For each new behaviour, anything a caller could notice, error paths included, the executor asks: if this broke, would a planned or existing test fail? If one would, it adds nothing; if none would, it adds a test. A test that runs the code but would not fail if it broke does not count. Code with no behaviour of its own, such as wiring, plain data, logging or generated code, needs no test of its own. New behaviour the executor leaves untested is listed with the reason. A bug fix is proven by a test that fails on the old code.

**Hangs and flaky tests.** A timeout catches a hang; a slow test or run is reported, never failed. A flaky test, one that passes and fails on the same code, is fixed or quarantined, never rerun until it passes.

**Text assertions.** Exact-text assertions are tests only for stable machine-consumed contracts. Prose presence is never proof of writing quality, procedure, judgment or a governed event, and a prose search is not replaced by a classifier or another harness: inspect the artifact, exercise the behaviour or perform the review.

**Cheap checks stay light.** Keep ordinary cheap checks lightweight: no registry, score, quota or per-test form, no universal tier, and no change to every group of tests. Fast runtime alone does not make a check cheap. A cheap focused check needs only a brief explanation of its risk and method.

**The testing guide.** Read the project's testing guide for its sizes, budgets and limits, and apply them to every test you add or change. Consult it with the executable inventory, prefer an existing family that faithfully covers the risk, and reject a redundant case justified only by family membership. Plan a guide update only when the project's level or a declared size, lane, budget or limit changes, or a family's purpose, protected risk, apparatus, trigger, limitation or reconsideration condition.

**Broad runs.** Run broad verification only for a named affected shared assumption, component, integration or release boundary, migration risk, test-infrastructure surface or similar risk that narrower evidence cannot cover. Otherwise reuse evidence whose basis, assumptions and claims still apply, and record why.

**Fixtures and harnesses.** Retain a fixture tree or a temporary repository only when the behaviour depends on repository shape or lifecycle and no direct check, inline input or existing bounded environment is faithful, with its contents and lifetime at the minimum and its authoring, synchronization, diagnosis and cleanup counted in its burden. Decision-investigation apparatus is disposable unless its account supports promotion.

**Cleanup.** Each test removes every temporary folder, worktree or process it creates, including when it fails. A passing suite does not show that it did: prove it mechanically, for example with a runner guard that fails the run and names each entry left behind. Such a guard proves only the entries it checks. Do not rely on a file-level cleanup hook whose timing the runner does not guarantee.

**Start: every project with tests.** Every paragraph above applies at every level. A suite seldom grows slow or untrusted from one bad decision, but from many reasonable ones with no number attached, and these habits cost almost nothing. The project keeps a time target for its everyday run. A project is at Start until its testing guide names another level, and it moves up only when the next level's entry condition holds and has been measured, never in case it is needed.

**Growing.** A project enters Growing when its everyday run is over its time target, several agents share one host, or a release depends on the tests. By then each change runs the suite several times, and on a shared host each run slows the others. Long tests, like large ones, run only in the slow lane, and agents never run the slow lane. Limits only go down, and tests moved between lanes meet every limit of their new lane. Selection of tests by changed path is relied on only once real changes show that it runs a test for every changed path. Lane time is watched as a trend.

**Large.** A project enters Large when lane time or selection keeps slipping despite Growing, or when timings vary too much between hosts to judge. At this size wall time on a shared host is too noisy to judge by, and a tightened check catches changes already under way. A time budget blocks a change only for a suite that change selects, and only once the budget's measured noise is under half its headroom; time spent waiting for a shared lock never counts. Lane times are judged only on the project's named reference machine. A test check that tightens states its effect and gives changes already under way a grace period.

**Left out.** The standard sets no whole-project coverage target, no test or mapping for every line of code, no test-first method, no ratio of test kinds and no mutation testing.

=== THE PLAN TEMPLATE (tasks.md) ===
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

=== THE APPROVED PROPOSAL ===
# Proposal · fix-slug-digits

## Why

`make_slug()` in `notes/slug.py` drops digits, so the note titled "Release 2.1 plan" gets the slug `release-plan`, which collides with the note "Release plan". Users have reported overwritten notes.

## What changes

`make_slug()` keeps ASCII digits. Nothing else in the slug rules changes.

## Impact

`notes/slug.py` only. Existing slugs are not rewritten; only new notes get the corrected slug.

=== THE APPROVED DESIGN ===
# Design · fix-slug-digits

## Context

`notes/slug.py` builds a slug with `re.sub(r"[^a-z]+", "-", title.lower()).strip("-")`. The character class leaves out digits. The project's tests live in `tests/`, run with `pytest`, and take about 20 seconds. Its testing guide (`docs/testing.md`) states no level.

## Decision

Change the character class to `[^a-z0-9]+`.

## Claims

1. A title with digits keeps them in its slug: "Release 2.1 plan" gives `release-2-1-plan`.
2. Titles without digits give the same slug as before.

## Risks

Low. The second claim is already guarded by `tests/test_slug.py::test_letters_only`.

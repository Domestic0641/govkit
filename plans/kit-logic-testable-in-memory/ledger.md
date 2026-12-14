# Plan ledger: kit-logic-testable-in-memory

---

entry: 1
kind: approval
record: plan-ledger
plan: kit-logic-testable-in-memory
action: planning
route: plan written
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: yes
base: ffdfe2dac
summary: Develops and tests a four-step standards-alignment refactoring methodology on govkit's own code and test surfaces: mechanically identify hotspots (file LOC, git
approved: meaning
checked: 2026-12-14T22:42:50.710Z
recorded: 2026-12-14T22:44:33.693Z


## Approved
The Meaning part of plans/kit-logic-testable-in-memory/plan.md as checked (fingerprint d811558a0096).
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Should this first slice cover both taken-up follow-ups plus all three high-payoff seam families (hand close/packets, deliver/complete reuse/reports, and action routing/corrections) to target ~270–320 s wall time, or start with the smaller packets-and-reports-only slice (~330–355 s)?**

- Recommended: Take both taken-up follow-ups plus all three seam families, ordered from smallest/lowest-risk (close adapter and reuse formatter) to packet builders, report builders, and routing/correction decisions.
- Other options, not recommended: The smaller packets-and-reports-only slice (uncertain to clear 360 s comfortably) and the routing-only slice (insufficient savings alone).
- Why: Reaches an estimated 100–150 s wall reduction (~270–320 s total, comfortably under the 360 s Growing budget) while staying bounded—leaving plan.mjs, loop.mjs engine, git-store.mjs, launch.mjs, verification-run.mjs, and real-git lifecycle tests untouched—and validates the refactoring methodology across three distinct seam shapes.

### How it will be built

- Develops and tests a four-step standards-alignment refactoring methodology on govkit's own code and test surfaces: mechanically identify hotspots (file LOC, git commit frequency, diff churn, I/O mixing, and test-time/helper signals) and review surfaces against `code-design.md`, `testing.md`, and `test-operations.md`; rank candidates by cost and duplication; plan single-owner pure-decision seams; and implement and measure behaviour-preserving refactors.
- Resolves both taken-up follow-ups by introducing one single-owner close decision/adapter across hand and loop (`the-close-after-a-filing-exists-in-three-20261214`) and one single-owner check-reuse sentence formatter in `deliver.mjs` (`the-sentence-that-says-a-check-is-reused-20261214`).
- Extracts pure decision and text-composition seams in `hand.mjs`, `deliver.mjs`, `complete.mjs`, and `action.mjs` behind thin I/O shells, and converts the pure decision and text assertions in the slowest test files to run in memory over plain data while keeping real git only for merges, branches, worktrees, clones, remotes, and repository lifecycle.
- Aims to bring the full project check from 419.7 s down to an estimated 270–320 s (comfortably under the 360 s Growing target) without changing any kit behaviour or requirements.
- Leaves out a big-bang rewrite of the entire kit, changes to hosted projects' codebases, and packaging the methodology into a repeatable hosted-project agent process (captured as a follow-up).

### What changes where

| Part | Where | What changes |
|---|---|---|
| Close boundary | `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs` | Single pure close decision + thin close adapter used by `afterTakeIn`, rehand, `endHands`, `fileLoopWorker`/`fileLoopEvidence`, and `loop.mjs:recover`. |
| Check-reuse boundary | `govkit/bin/lib/deliver.mjs` | Single pure reuse-sentence formatter used by both `deliverCheck` and `initiateCheck`. |
| Packet composition | `govkit/bin/lib/hand.mjs` | Pure packet builders accepting plain plan/item/ledger/query data; git/file reads stay in thin `reviewInputs`/`tasksInputs`/`loopInputs`/`researchInputs` shells. |
| Check & completion reports | `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs` | Pure mechanical-check and completion-report builders over plain inputs; git/subprocess execution stays in thin shells (`acceptedRun` remains real). |
| Routing & corrections | `govkit/bin/lib/action.mjs` | Pure routing, next-step, and correction decision functions over plain stage/plan/ledger/draft facts; commits and worktrees stay in thin shells. |
| Slow test suites | 11 slowest `tests/govkit/*.test.mjs` files | Decision/text cases call the pure functions directly in memory; real-git cases stay only for merges, branches, worktrees, clones, remotes, and repository lifecycle. |

### Simpler alternatives considered

- **Smaller slice (follow-ups + hand packets + deliver/complete reports only, skipping `action.mjs` routing):** saves an estimated 65–90 s wall (~330–355 s total), which risks staying close to or above the 360 s Growing target and leaves the single slowest test file (`action-corrections.test.mjs`, 113.9 s) untouched.
- **Routing-only slice (follow-ups + `action.mjs` only):** saves an estimated 45–55 s wall (~365–375 s total), which is not enough to meet the 360 s target on its own.
- **Snapshot/fixture caching alone without seam extraction:** speeds up some repo setup but leaves duplicated boundaries and mixed pure/I/O modules in place, failing `govkit standard code-design` and `govkit standard testing`.

### Risks and assumptions

- Assumes: existing output strings, refusal messages, and route transitions are preserved byte-for-byte across all extracted seams (checked: existing test assertions pin these strings; verified by running affected tests and the full project check).
- Assumes: 35–50% of file-seconds in the targeted 11 slow test files are pure decision/text cases that can move in memory, inferred from research `#88` and `#293` (not checked)
- Risk: `action.mjs` (`routeRun`) is touched by every governed change, so a subtle behaviour drift could break routing → mitigate by extracting pure decision helpers in small, behaviour-preserving steps with existing real-git lifecycle tests kept intact as an end-to-end safety net.
- Risk: measured wall time after the three seam families could still land above ~330 s → mitigate by measuring at delivery check and, if needed, converting one bounded fallback seam (draft builders or remaining pure cases in `action-intent.test.mjs`) before acceptance.

### The ratings

- Risk: middle: Refactors core govkit library seams (`hand.mjs`, `deliver.mjs`, `complete.mjs`, `action.mjs`) and rewrites slow repository-backed tests to run in memory while preserving exact behaviour and output strings.
- Openness: middle: Target standards (`code-design.md`, `testing.md`, `test-operations.md`) and top slow seams are clear; exact pure-core boundaries and methodology refinements are validated during this first slice.
- Reach: high: Touches core govkit library modules and 11 of the slowest test files across the kit.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### Actions that need your yes

None are needed beyond this change's own branch and the project's publishing setting.

### If you say yes

- The plan's tasks are written next, then reviewed, then built.
- Only the actions listed above are taken; any other stops the work and is asked about alone.

### Your choice

1. Approve and begin (recommended): the plan's tasks are written next, then reviewed, then built, and you are asked to accept it.
2. Approve and hold: your yes is recorded and the tasks are written and reviewed, and then nothing is built until you say to go ahead.
3. Revise: nothing is recorded; tell me what to change.
4. Withdraw: the change is dropped and nothing is recorded.

Say yes to approve and begin.
## What changed
first approval
## Follow-ups read
- start-independent-delivery-review-only-w-20261214 · Start independent delivery review only with the terminal proof attached (open when the Meaning was checked)
- project-check-ran-493-9-s-against-the-36-20261214 · Project check ran 493.9 s against the 360 s expected time (open when the Meaning was checked)
- omit-full-research-reports-and-duplicate-20261214 · Omit full research reports and duplicated Proofs run/Mechanical check from delivery-review packets (open when the Meaning was checked)
- language-agnostic-mechanical-enforcement-20261214 · Language-agnostic mechanical enforcement for code-design and test-separation standards (open when the Meaning was checked)
- allow-govkit-to-recover-or-clear-a-deliv-20261214 · Allow govkit to recover or clear a delivery check orphaned by a server restart (open when the Meaning was checked)
- the-correction-evidence-guard-red-for-du-20261213 · The `correction evidence guard` red for duplicate dispatch depends on task 11.2's dispatch selection; the fixture records `--tasks 2` in the admission line, so a future change to hand grouping will need the same assertion kept in step (open when the Meaning was checked)
- avoid-crediting-unrelated-test-count-cha-20261212 · Avoid crediting unrelated test count changes to a settings edit (open when the Meaning was checked)
- a-change-that-the-plan-says-must-merge-a-20261208 · A change that the plan says must merge after another (here `one-readable-timer`) is not brought up to the default branch before the delivery check, so the check runs on code that would not be merged as is (open when the Meaning was checked)
- for-simple-work-of-a-few-lines-with-a-co-20261207 · For simple work of a few lines with a command-run proof, the planner may carry out the task and review its own delivery without asking the owner (open when the Meaning was checked)

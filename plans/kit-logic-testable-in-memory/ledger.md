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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: kit-logic-testable-in-memory
action: plan-review
route: findings
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: 2a532a76a
summary: Challenge review found 4 open issues: Task 7 cannot measure all 11 files under worker rules, Task 1's proof does not verify its hotspot table, Tasks 2–6 use slow multi-file proofs (and Task 2 misses loop.mjs tests), and the plan cites research question #293 instead of report #294. Ratings and approach are otherwise sound.
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: yes

## Read
- Plan commit `2a532a76aadca0d0a0712e0ab8156066c8822ed5` (`plans/kit-logic-testable-in-memory/plan.md` Meaning and Tasks, and owner approval in entry 1 of `plans/kit-logic-testable-in-memory/ledger.md`).
- Capability `review` purpose and requirements (`R1`–`R11`), wanted item `kit-logic-testable-in-memory`, and research entries `#88`, `#251`, and `#293` (question) from the packet.
- Read beyond the packet: `records:research.md` entry `#294` (the actual answered research report for `#293`, omitted from the packet because the plan cited `#293`), `records:follow-ups/the-close-after-a-filing-exists-in-three-20261214.md`, `records:follow-ups/the-sentence-that-says-a-check-is-reused-20261214.md`, `plans/code-design-and-test-separation-standard/test-times.json`, `govkit.yaml`, `govkit/rules/ratings.md`, `tests/TESTING.md`, and source/test locations in `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/loop-hand.test.mjs`, `tests/govkit/deliver.test.mjs`, and `tests/govkit/delivery-run.test.mjs`.

## Do the tasks carry the whole meaning and nothing more?
- `Parts affected` covers all five production modules (`hand.mjs`, `loop.mjs`, `deliver.mjs`, `complete.mjs`, `action.mjs`) and all 11 targeted test files. Grepping `closeSession`/`closeLoopWorker`, `Reused:`, and `reviewInputs`/`tasksInputs`/`loopInputs`/`researchInputs` confirmed no other production modules own those boundaries.
- No task uses `Where: here`; all tasks go to workers.
- However, three task-level problems block approval of the task list as written (see Findings 1–3):
  1. **Task 7** asks a worker to compare measured durations across all 11 refactored test files against `test-times.json` and summarize methodology lessons, but the worker card and `tests/TESTING.md` forbid workers from running tests outside their Proof, Task 7's Proof runs only 2 of the 11 files without `test-times.mjs`, and `deliver-check` is the single owner of suite timing measurement. Task 7 also marks methodology synthesis as `Mechanical: eligible` / `cheap-executor`.
  2. **Task 1** has a Proof that only prints `Object.keys(t.files || t).length` from an existing JSON file on `main`, which does not prove LOC, git commit frequency, diff churn, I/O-call presence, or fixture-helper counts; its `Read:` list also names only 4 `govkit/bin/lib/` files while step 1.1 queries `govkit/bin/lib/*.mjs` and `tests/govkit/*.test.mjs`.
  3. **Tasks 2–6** use multi-file slow test suites as Proofs (baseline 86–371 file-seconds per task). Because `deliver.mjs:531` (`proofCoveredByCheck`) only deduplicates exact matches against the full project check command, `deliver-check` will execute all of those multi-file proofs in addition to the full project check. In addition, Task 2 modifies `govkit/bin/lib/loop.mjs` (`recover`) and `hand.mjs` (`fileLoopEvidence`/`closeLoopWorker`), which are tested by `tests/govkit/loop.test.mjs` (1.6 s) and `tests/govkit/loop-hand.test.mjs`, neither of which is run by Task 2's proof (`hand-return.test.mjs`, `hand-end.test.mjs`).

## Are the Tests and Documentation sections sound?
- **Tests:** The planned tests align with `govkit/standards/testing.md` and `govkit/standards/code-design.md`: each pure boundary gets in-memory unit tests over plain data, and bullet 6 explicitly justifies the retained real-git lifecycle tests (merges, branches, worktrees, clones, remotes, repository commits) in the project check lane. No new test file is added (so `tests/TESTING.md`'s >20 s new-file cost review does not trigger), and Tasks 2–3 order tests before code. The task Proofs themselves violate the short-proof rule (Finding 3).
- **Documentation:** "none" is accurate for kit text and user-facing docs; however, it relies on Task 7's execution report for the after-measurements, which should instead come from the delivery check's `test-times.json` once Task 7 is corrected or removed (Finding 1).

## Are the stated risks true, and what was left out?
- **Byte-for-byte preservation assumption:** Largely true for unchanged tests, but **leaves out shell-wiring regression risk**: when Tasks 4–6 replace scratch-repo tests with in-memory pure-core tests, an I/O wrapper (`reviewInputs`, `tasksInputs`, `loopInputs`, `researchInputs`, `deliverCheck`, `initiateCheck`, `completionBlocks`, `preflight`, `nextOf`, `routeRun`) could mis-pass arguments or drop a field while the pure-core tests still pass. Retaining at least one end-to-end shell test per extracted seam mitigates this (recorded as a note).
- **35–50% pure share assumption:** Correctly marked unchecked, though it cites `#293` instead of `#294` (Finding 4). Because `complete-merge.test.mjs` (110.5 s) and `complete-clones-and-checks.test.mjs` (85.4 s) are mostly real merges/clones, hitting 35–50% across all 11 files relies heavily on high conversion rates in `action-corrections`, `action-intent`, `delivery-gates`, `hand-packets`, and `hand-rereview`.
- **`action.mjs` (`routeRun`) risk and >330 s fallback risk:** Both are true. Note that invoking the "draft builders" fallback (`items.mjs`, `records.mjs`, `render.mjs`) is outside `Parts affected` and `Not included`, so it would require a task/plan amendment rather than an ad-hoc delivery edit.
- **Left out:** Keeping extracted pure functions inside the existing I/O-importing files (`action.mjs` 2,548 LOC, `hand.mjs` 1,667 LOC, `deliver.mjs` 1,281 LOC, `complete.mjs` 739 LOC) means a mechanical zero-I/O import check (`code-design.md` rule 5) cannot guard them from future I/O creep (recorded as a note).
- **Surface check:** Verified directly against `hand.mjs`, `loop.mjs`, `deliver.mjs`, `test-times.json`, and `records:research.md` `#294`; research `#294` covers every surface the Meaning touches.

## Can the tasks deliver the meaning and serve the purposes?
- Once Findings 1–4 are settled (fixing Task 1's proof/read scope, tightening Tasks 2–6's proofs and adding `loop.test.mjs` to Task 2, removing/reworking Task 7, and fixing `#293` → `#294`), Tasks 1–6 deliver the Meaning: both taken-up follow-ups are collapsed to single owners, pure decision/text seams are extracted across `hand.mjs`, `deliver.mjs`, `complete.mjs`, and `action.mjs`, and pure cases in the 11 slowest test files move in memory while real-git lifecycle tests remain.
- The Meaning delivers wanted item `kit-logic-testable-in-memory`, serves the `review` capability's purpose (keeping checks short as the kit grows), and keeps untouched `review` requirements (`R1`–`R11`) true.

## Is the research enough to judge the approach?
- **Substantively yes, once `#294` is read:** Research report `#294` (supported by `#88` and `#251`) directly measured `plans/code-design-and-test-separation-standard/test-times.json`, located every duplicated close and check-reuse site with exact line numbers, mapped the mixed pure/I/O seams, and compared three bounded slice options with explicit wall-time estimates and confidence limits.
- **Record defect (Finding 4):** The plan cited entry `#293` (the open question) instead of `#294` (the answered report) in `Parts affected`, `Risks and assumptions`, and `Research relied on`, causing `#294` to be omitted from the review packet. Fixing the citation to `#294` resolves this.

## Is there a better way the plan did not list?
- Tested all three listed alternatives (smaller packets+reports slice, routing-only slice, snapshot caching alone) against `test-times.json` and `#294`: all three are accurately rejected for either missing the 360 s Growing target or leaving duplicated/mixed seams in place.
- **Two unlisted alternatives worth noting:**
  1. **Dedicated zero-I/O `*-core.mjs` modules** (e.g., `hand-core.mjs`, `deliver-core.mjs`, `complete-core.mjs`, `action-core.mjs`, modelled on `plan.mjs` with 0 I/O imports) instead of keeping pure functions inside the existing 739–2,548-line mixed files. That would shrink the overgrown modules and let a mechanical import test enforce `code-design.md` rule 5. It is not required to meet the approved Meaning (so it is a note/follow-up, not a finding), but is cleaner long-term.
  2. **Smaller per-module tasks instead of bundling Tasks 4–6** (e.g., separating `deliver.mjs` from `complete.mjs` in Task 5, and splitting `action-corrections`/`check-route` from `action-intent`/`open` in Task 6) to lower worker blast radius and keep proofs small.
- **What would make the approach fail:** (a) Replacing scratch-repo tests with pure-core tests without keeping a thin shell test per seam, letting wrapper drift pass unnoticed; (b) overestimating the pure share in `complete-merge`, `complete-clones-and-checks`, and `action-intent`, leaving wall time above 360 s; (c) subtle string/refusal drift in `action.mjs:routeRun` breaking governed workflows.

## Is the plan's level right?
- Rated independently by `govkit/rules/ratings.md`:
  - **Risk: middle** — Agree. Changes are fully reversible by revert (low), mistakes in core routes/packets/reports are caught quickly by the suite or first use (low–middle), and core kit reliability plus 11 rewritten test files put meaningful objective value at stake and trigger the "touching checks/guards" floor (middle). Nothing irreversible or published is affected (not high).
  - **Openness: middle** — Agree. The item admits a few well-defined slice and seam-boundary options rather than one obvious answer or an undefined problem.
  - **Reach: high** — Agree. Touches 5 core library modules used by every governed change (`action.mjs`, `hand.mjs`, `loop.mjs`, `deliver.mjs`, `complete.mjs`) and 11 of the main test suites.
- **Review level (`challenge`):** Right for Risk=middle, Openness=middle, Reach=high.

## What could be improved
- Extract dedicated zero-I/O `*-core.mjs` modules (modelled on `plan.mjs`) in a follow-up once these seams stabilize, and add a fast structural test enforcing `code-design.md` rule 5 (zero I/O imports in pure cores) across `govkit/bin/lib/`.
- File the hosted-project follow-up (already planned in Executive summary / Not included) to turn the four-step standards-alignment refactoring methodology into a repeatable govkit workflow after delivery measurements confirm what worked.
- Improve `govkit/bin/lib/hand.mjs` research-citation resolution so that citing a `kind: question` entry either warns at plan check or automatically pulls its answering `kind: report` entry into review packets, preventing silent omission of cited research under R5.

## Findings
- [corrected] Task 7 asks a worker to compare measured test durations across all 11 refactored test files and synthesize methodology lessons, which violates the worker test-run rule (`packet.4.md` / `tests/TESTING.md`: run only the task's Proof, not other files or the suite), cannot be satisfied by its 2-file Proof without the `test-times.mjs` reporter, duplicates `deliver-check`'s single suite-timing role, and mislabels synthesis as `Mechanical: eligible` / `cheap-executor` · evidence: `plans/kit-logic-testable-in-memory/plan.md` Task 7 vs `tests/TESTING.md:32-36` and worker procedure · touches: tasks · why: Removed Task 7; deliver-check owns suite timing measurement and test-times.json.
- [corrected] Task 1's Proof only counts keys in the existing `plans/code-design-and-test-separation-standard/test-times.json` file and does not verify file LOC, git commit frequency, diff churn, I/O-call presence, or fixture-helper counts; its `Read:` list also names only 4 `govkit/bin/lib/` files while step 1.1 queries `govkit/bin/lib/*.mjs` and `tests/govkit/*.test.mjs` · evidence: `plans/kit-logic-testable-in-memory/plan.md` Task 1 vs R4 ("Each proof shows what it claims") · touches: tasks · why: Updated Task 1 Read list to all 5 lib modules and 11 test files and updated its Proof to verify LOC, commit frequency, and I/O counts.
- [corrected] Tasks 2–6 use slow multi-file test suites as Proofs (baseline 86–371 file-seconds per task, which `deliver.mjs:531` `proofCoveredByCheck` will not deduplicate against the full project check), and Task 2's Proof omits `tests/govkit/loop.test.mjs` (1.6 s) / `tests/govkit/loop-hand.test.mjs` even though Task 2 edits `govkit/bin/lib/loop.mjs` (`recover`) and `hand.mjs` (`fileLoopEvidence`/`closeLoopWorker`) · evidence: `plans/kit-logic-testable-in-memory/plan.md` Tasks 2–6, `plans/code-design-and-test-separation-standard/test-times.json`, `govkit/bin/lib/deliver.mjs:531-540`, `tests/govkit/loop.test.mjs:239,622` · touches: tasks · why: Changed Tasks 2-6 Proofs to fast focused --test-name-pattern runs and added tests/govkit/loop.test.mjs to Task 2.
- [corrected] The plan cites research question `#293` (`kind: question`, `status: open`) instead of research report `#294` (`kind: report`, `outcome: answered`) in `Parts affected`, `Risks and assumptions`, and `Research relied on`, which caused `#294` to be omitted from the plan-review packet (a reference fix that leaves the approved meaning unchanged under R7) · evidence: `records:research.md` entries `#293` and `#294` vs `plans/kit-logic-testable-in-memory/plan.md` · touches: meaning · why: Fixed research citation from #293 to #294 across Parts affected, Risks and assumptions, and Research relied on (meaning unchanged under R7).
- [note] When Tasks 4–6 replace scratch-repo tests with in-memory pure-core tests, each thin I/O wrapper (`reviewInputs`, `tasksInputs`, `loopInputs`, `researchInputs`, `deliverCheck`, `initiateCheck`, `completionBlocks`, `preflight`, `nextOf`, `routeRun`) should retain at least one end-to-end shell test so wrapper/argument-mapping drift cannot pass unnoticed.
- [note] Keeping extracted pure functions inside the existing mixed files (`action.mjs`, `hand.mjs`, `deliver.mjs`, `complete.mjs`) meets the approved Meaning, but does not allow a mechanical zero-I/O import guard (`code-design.md` rule 5); dedicated zero-I/O `*-core.mjs` modules are worth considering in a follow-up.

---

entry: 3
kind: plan-review
record: plan-ledger
plan: kit-logic-testable-in-memory
action: plan-review
route: findings
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: c3532d27c
summary: Meaning wording change (#293 to #294 in Research relied on) leaves approved meaning unchanged and brings #294 into the packet; Task 7 removal, Task 1 audit proof, and Tasks 3-6 focused proofs resolve entry 2's findings, but one open finding remains on Task 2's Proof (its --test-name-pattern="close" matches 0 of 39 tests in tests/govkit/loop.test.mjs).
reviewer: independent · gemini-4-neon
level: challenge
meaning-unchanged: wording: Fixed research citation #293 to #294 (report) in Research relied on; approved meaning unchanged under R7.

## Read
Commit `c3532d27c` (re-review over diff `2a532a76a..c3532d27c`). Read `plans/kit-logic-testable-in-memory/plan.md` at HEAD, `plans/kit-logic-testable-in-memory/ledger.md` entries 1 (approval at `2a532a76a`) and 2 (findings and settlements at `c3532d27c`), research report `#294` (now included in the packet) alongside `#88` and `#251`, `govkit/bin/lib/deliver.mjs:525-560`, `tests/govkit/loop.test.mjs:230-260,615-645`, and inspected test names across `tests/govkit/hand-return.test.mjs`, `tests/govkit/loop.test.mjs`, `tests/govkit/deliver.test.mjs`, and all 11 targeted test files; also verified Task 1's Proof command directly.

## Do the tasks carry the whole meaning and nothing more?
Checked all corrections from entry 2 against the Meaning and R4:
- Task 7 was removed cleanly; `deliver-check` owns suite timing and `test-times.json`.
- Task 1 now lists all 5 targeted `govkit/bin/lib/` modules and all 11 targeted `tests/govkit/` files in `Read:`, and its Proof command was verified to exit 0 in <1 s and print non-zero LOC, commit counts (last 100 commits), and I/O counts for all 5 modules.
- Task 3's Proof (`--test-name-pattern="reuse" tests/govkit/deliver.test.mjs`) matches 3 existing reuse tests plus the new in-memory `reuse` tests added in step 3.1.
- Tasks 4–6's Proofs (`--test-name-pattern="pure"` over each task's test files) match 0 existing slow tests in the 11 files, so they will execute only the fast in-memory `pure` tests converted by those tasks while `deliver-check` covers the retained real-git shell wiring and lifecycle tests.
- **Finding on Task 2:** Task 2's Proof (`node --test --test-name-pattern="close" tests/govkit/hand-return.test.mjs tests/govkit/loop.test.mjs`) silently skips all 39 tests in `tests/govkit/loop.test.mjs` (0 test names match `/close/i`; its `recover` tests use `restart` and `recovered`), and `loop.test.mjs` is not in Task 2's `Write:` list, leaving the `govkit/bin/lib/loop.mjs` change unproven by Task 2's Proof. See Findings.

## Are the Tests and Documentation sections sound?
Yes. `### Tests` now includes `loop.test.mjs` recover coverage for Task 2 and explicitly specifies retaining at least one end-to-end shell wiring path per extracted I/O wrapper alongside real-git lifecycle tests in Tasks 4–6. `### Documentation` cleanly drops the Task 7 reference and attributes after-measurements to the delivery check's `test-times.json`.

## Are the stated risks true, and what was left out?
Checked against research report `#294` (newly included in the packet): the 419.7 s wall / 1,240.2 file-seconds baseline, the 35–50% pure-share assumption, the `routeRun` risk, and the ~330 s fallback seam mitigation match `#294`'s observations and `Not checked` caveats. Noted in Findings that `plan.md:66` (and `plan.md:22`) still say `#293` instead of `#294`, though `#294` is now cited in `Research relied on`.

## Can the tasks deliver the meaning and serve the purposes?
Removing Task 7 and narrowing Tasks 2–6 Proofs to focused patterns preserves full delivery of the Meaning (both follow-ups, the three seam families, and in-memory test conversion) and leaves untouched requirements of `review` true, once Task 2's Proof is corrected to actually exercise `loop.test.mjs`.

## Is the research enough to judge the approach?
Yes. Research report `#294` is now present in the packet and was read in full. It profiles `plans/code-design-and-test-separation-standard/test-times.json` (419.7 s wall, 1,240.2 file-seconds across 52 files), locates exact line numbers for both taken-up follow-ups (`hand.mjs:708,884,1070,1104,1168`, `loop.mjs:497,514`, `deliver.mjs:779,790,1204`), maps mixed pure/I/O seams across `hand.mjs`, `action.mjs`, `deliver.mjs`, and `complete.mjs`, and compares three bounded slice options with explicit caveats in `Not checked`. Combined with `#88` and `#251`, every decision and claim in the Meaning rests on a report with no key question unasked.

## Is there a better way the plan did not list?
unchanged since entry 2

## Is the plan's level right?
unchanged since entry 2

## What could be improved
none

## Findings
- [corrected] Task 2's Proof (`node --test --test-name-pattern="close" tests/govkit/hand-return.test.mjs tests/govkit/loop.test.mjs`) silently runs 0 tests in `tests/govkit/loop.test.mjs` because none of its 39 test names match `close` (its `recover` cases are named with `restart` / `recovered`) and `loop.test.mjs` is not in Task 2's `Write:` list, leaving the `govkit/bin/lib/loop.mjs` edit unproven by Task 2's Proof; broaden the pattern to `close|restart|recover` or run `tests/govkit/loop.test.mjs` (1.6 s) unfiltered · evidence: `plans/kit-logic-testable-in-memory/plan.md:109-116`, `tests/govkit/loop.test.mjs:234,616` (0 of 39 test names match `/close/i`) · touches: tasks · why: Broadened Task 2 Proof pattern to close|restart|recover so loop.test.mjs recover tests run.
- [note] Entry 2's settlement for finding 4 states `#293` was changed to `#294` across `Parts affected`, `Risks and assumptions`, and `Research relied on`, but only `Research relied on` (`plan.md:80`) was updated; `Parts affected` (`plan.md:22`) and `Risks and assumptions` (`plan.md:66`) still cite `#293`. Because `#294` is now in `Research relied on` and included in the packet, the approved meaning is unchanged.

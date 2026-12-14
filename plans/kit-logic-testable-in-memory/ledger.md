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

---

entry: 4
kind: evidence
record: plan-ledger
plan: kit-logic-testable-in-memory
action: execute
route: delivered
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: a40a7371b
summary: Mechanical hotspot audit run over the 5 targeted govkit/bin/lib modules and 11 targeted tests/govkit files; ranked candidate tables recorded as the four-step methodology baseline, no files changed.
task: 1
outcome: done
worker: tasks-20261214225216 · deepseek/deepseek-flash

## Done
Ran read-only hotspot queries and produced the ranked baseline below. No repository files were changed; only this result file was written.

### Module hotspot ranking (last 100 commits)

| Rank | Module | LOC | Commits (last 100) | Diff churn (lines) | I/O calls |
|---|---|---|---|---|---|
| 1 | govkit/bin/lib/action.mjs | 2549 | 100 | 3637 (+2679/-958) | 49 |
| 2 | govkit/bin/lib/hand.mjs | 1668 | 79 | 2715 (+2191/-524) | 21 |
| 3 | govkit/bin/lib/deliver.mjs | 1282 | 44 | 2427 (+1854/-573) | 12 |
| 4 | govkit/bin/lib/complete.mjs | 740 | 39 | 1261 (+1000/-261) | 17 |
| 5 | govkit/bin/lib/loop.mjs | 835 | 9 | 1056 (+945/-111) | 12 |

Ranking weighs LOC, commit frequency, churn and mixed I/O counts: action.mjs and hand.mjs lead on all signals; deliver.mjs follows on size/churn; complete.mjs has more churn and I/O mixing than loop.mjs despite fewer LOC, while loop.mjs is stable (9 commits) and lowest priority.

### Test-helper and duration ranking (from plans/code-design-and-test-separation-standard/test-times.json, total 419.7 s)

| Rank | Test file | Seconds | Tests | LOC | inRepo | openAndPlan | toCompletion | fake* |
|---|---|---|---|---|---|---|---|---|
| 1 | tests/govkit/action-corrections.test.mjs | 113.9 | 50 | 1150 | 56 | 20 | 0 | 0 |
| 2 | tests/govkit/complete-merge.test.mjs | 110.5 | 37 | 606 | 44 | 6 | 3 | 2 |
| 3 | tests/govkit/delivery-gates.test.mjs | 100.7 | 29 | 688 | 28 | 7 | 0 | 4 |
| 4 | tests/govkit/action-intent.test.mjs | 98.7 | 81 | 1486 | 80 | 21 | 0 | 13 |
| 5 | tests/govkit/hand-packets.test.mjs | 86.1 | 63 | 1088 | 64 | 0 | 0 | 78 |
| 6 | tests/govkit/complete-clones-and-checks.test.mjs | 85.4 | 22 | 365 | 20 | 3 | 5 | 0 |
| 7 | tests/govkit/deliver.test.mjs | 74.4 | 36 | 607 | 35 | 7 | 0 | 0 |
| 8 | tests/govkit/hand-rereview.test.mjs | 73.5 | 37 | 739 | 39 | 2 | 0 | 25 |
| 9 | tests/govkit/hand-return.test.mjs | 51.2 | 59 | 870 | 47 | 0 | 0 | 23 |
| 10 | tests/govkit/check-route.test.mjs | 42.6 | 32 | 565 | 30 | 2 | 4 | 4 |
| 11 | tests/govkit/open.test.mjs | 41.7 | 33 | 693 | 36 | 0 | 0 | 0 |

Ranking is by duration (highest cost first); the helper columns show the scratch-repo/in-memory seam targets for Tasks 4–6.

## Proof observed
- Command: node -e "const fs=require('fs'),cp=require('child_process');const lib=['action','hand','deliver','complete','loop'].map(n=>{const p='govkit/bin/lib/'+n+'.mjs',s=fs.readFileSync(p,'utf8');const commits=cp.execSync('git log -n 100 --oneline -- '+p,{encoding:'utf8'}).trim().split('\n').filter(Boolean).length;const io=(s.match(/\b(execFileSync|spawnSync|readFileSync|writeFileSync)\b/g)||[]).length;return {p,loc:s.split('\n').length,commits,io};});console.log(JSON.stringify(lib));if(lib.some(x=>!x.loc||!x.commits))process.exit(1)"
- Expected: exits 0 and prints non-zero LOC, commit frequency, and I/O counts for all 5 modules alongside the test-helper table in the execution report.

Observed output (exit 0):
[{"p":"govkit/bin/lib/action.mjs","loc":2549,"commits":100,"io":49},{"p":"govkit/bin/lib/hand.mjs","loc":1668,"commits":79,"io":21},{"p":"govkit/bin/lib/deliver.mjs","loc":1282,"commits":44,"io":12},{"p":"govkit/bin/lib/complete.mjs","loc":740,"commits":39,"io":17},{"p":"govkit/bin/lib/loop.mjs","loc":835,"commits":9,"io":12}]

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
- Consider dedicated zero-I/O `*-core.mjs` modules for extracted pure decisions so a mechanical no-I/O import guard can enforce code-design.md rule 5 (noted by plan review; follow-up).

## Findings
none

---

entry: 5
kind: evidence
record: plan-ledger
plan: kit-logic-testable-in-memory
action: execute
route: delivered
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: a40a7371b
summary: Unified the close-after-filing decision into one pure closeDecision helper and one thin closeWorker adapter used by afterTakeIn, rehand, endHands, fileLoopEvidence and loop recover, preserving existing wording and pid/already-closed/cannot branches, with in-memory close tests.
task: 2
outcome: done
worker: tasks-20261214225249 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand.mjs`: added exported pure `closeDecision` (styles `worker`, `filed`, `rehand`, `end`) and thin `closeWorker` adapter; replaced the close blocks in `afterTakeIn`, rehand, `endHands`, and `fileLoopEvidence`.
- `govkit/bin/lib/loop.mjs`: `recover` now calls `closeWorker` directly with unchanged behaviour.
- `tests/govkit/hand-return.test.mjs`: added two in-memory `close` tests covering already-closed, no-ref, `pid:` ref, missing-launcher, ok/did true, ok/did false, cannot, refusal and fallback wording across all four wording styles.

## Proof observed
- Command: `node --test --test-name-pattern="close|restart|recover" tests/govkit/hand-return.test.mjs tests/govkit/loop.test.mjs`
- Result: 12 tests, 12 pass, 0 fail (including both new close tests) · passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 6
kind: evidence
record: plan-ledger
plan: kit-logic-testable-in-memory
action: execute
route: delivered
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: a40a7371b
summary: Extracted the single pure check-reuse sentence formatter `reuseSentence` in `govkit/bin/lib/deliver.mjs`, called it from `deliverCheck` and `initiateCheck`, added in-memory `reuse` unit tests covering both forms in `tests/govkit/deliver.test.mjs`, and trimmed redundant prose-only reuse-wording assertions from repository tests while keeping adoption and non-rerun checks.
task: 3
outcome: done
worker: tasks-20261214225424 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: added pure exported `reuseSentence({since, notRun, already, runId})`, owning both the `deliverCheck` form (9-character time slice and `not run again: … (--fresh runs everything again)`) and the `initiateCheck` form (adopted `passed`/`failed`/`timed out` result with optional run id). `deliverCheck` now builds its reuse line through it for both the mechanical-check block and standalone line; `initiateCheck` builds its adopted-result reuse line through it.
- `tests/govkit/deliver.test.mjs`: added two in-memory tests named with `reuse` covering the `deliverCheck` and `initiateCheck` forms over plain inputs; removed redundant prose-only reuse-wording assertions from the existing repository tests while retaining their adoption, non-rerun, fresh-rerun and changed-code-rerun checks.

## Proof observed
`node --test --test-name-pattern="reuse" tests/govkit/deliver.test.mjs` — 6 tests, 6 pass, 0 fail · passed.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 7
kind: evidence
record: plan-ledger
plan: kit-logic-testable-in-memory
action: execute
route: delivered
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: a40a7371b
summary: Extracted pure packet builders and timer/cost helpers in `govkit/bin/lib/hand.mjs` while keeping git/file reads in the thin wrapper functions, and added in-memory `pure` tests over plain data in `hand-packets.test.mjs`, `hand-rereview.test.mjs`, and `hand-return.test.mjs`; the pure proof passes 10 tests with 0 failures.
task: 4
outcome: done
worker: tasks-20261214225550 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/hand.mjs`: extracted and exported pure `researchPacket`, `tasksPacket`, `loopInputsOf`, `packetDiffSection`, `settledFindings`, `meaningReReview`, `costLine`, `expectedFrom`, `expectedWords`, `wakeTimesOf`, `firstCheckOf`, `kindOfWork`, `timerName`, `timerRecord`, and `clockOf`; the filesystem/git reads stay in `researchInputs`, `tasksInputs`, `loopInputs`, and `reviewInputs` (and `expectedMinutes`/`costText` remain thin wrappers). Packet output composition is unchanged.
- `tests/govkit/hand-packets.test.mjs`: added in-memory `pure` tests for research, tasks, loop, and packet split/size packet builders over plain plan/ledger/query data, alongside the retained end-to-end shell and fake-launcher/real-git tests.
- `tests/govkit/hand-rereview.test.mjs`: added in-memory `pure` tests for packet diff sections, settled findings, cost text, and re-review meaning wording.
- `tests/govkit/hand-return.test.mjs`: added in-memory `pure` tests for expected-time math and timer math over plain inputs.

## Proof observed
`node --test --test-name-pattern="pure" tests/govkit/hand-packets.test.mjs tests/govkit/hand-rereview.test.mjs tests/govkit/hand-return.test.mjs` passed: 10 tests, 10 pass, 0 fail.

## Differs from the task
No; pure cases were added as in-memory tests while all existing end-to-end shell, real-git, and fake-launcher tests were retained.

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] The extracted pure functions still live in the mixed `hand.mjs` module, as permitted by the approved plan; a dedicated zero-I/O module remains the follow-up already noted in the plan review.

---

entry: 8
kind: evidence
record: plan-ledger
plan: kit-logic-testable-in-memory
action: execute
route: delivered
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: a40a7371b
summary: Extracted pure mechanical-check report and verdict-flag helpers in deliver.mjs, a pure fresh-review decision helper in deliver.mjs, and pure preflight blocker and completion-report helpers in complete.mjs; converted the pure check, report, preflight, record-fill, reuse, correction and verdict cases to in-memory tests named pure across the four test files while retaining real merge, clone, bare-origin, fetch and shell-wiring tests.
task: 5
outcome: done
worker: tasks-20261214225732 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/deliver.mjs`: added pure `mechanicalCheck`, `mechanicalCheckDocument`, `verdictFlag`, and `freshDecision` helpers, exported and used them from `deliverCheck`, `flagFor`, and `needsFresh`; kept git and subprocess execution in the existing thin shells.
- `govkit/bin/lib/complete.mjs`: exported pure `simpleReport`, extracted pure `preflightBlockers` from `preflight` and pure report composition helpers (`appliedText`, `deliveredLines`, `changeLines`, `deliveredText`, `confirmLines`), keeping `acceptedRun` and all repository/git reads real in shells.
- `tests/govkit/deliver.test.mjs`: renamed reuse sentence cases to `pure` and added pure in-memory cases for `whoReviews`, `freshDecision`, `verdictFlag`, `mechanicalCheck`, and `mechanicalCheckDocument`; removed the duplicate repository-backed pure decision cases, keeping shell wiring tests.
- `tests/govkit/complete-merge.test.mjs`: replaced repository-backed simple-report summaries/actions cases with pure `simpleReport` tests and added a pure `preflightBlockers` decision test covering ready, moved base, combined blockers and invalid plan/approval cases; retained real merge, branch, worktree and bare-origin tests.
- `tests/govkit/complete-clones-and-checks.test.mjs`: added pure `fillDelivery`, `completionEntry`, `projectCoverage` and `passOfEntries` reuse/record-fill tests; retained real clone, bare-origin and fetch tests.
- `tests/govkit/delivery-gates.test.mjs`: added pure tests for correction declarations, `deliveryCorrections`, `stateOfVerdicts` and `currentResult`; renamed the existing in-memory correction-count cases to `pure`; retained real repository settlement lifecycle tests.

## Proof observed
`node --test --test-name-pattern="pure" tests/govkit/deliver.test.mjs tests/govkit/complete-merge.test.mjs tests/govkit/complete-clones-and-checks.test.mjs tests/govkit/delivery-gates.test.mjs` passed: 14 tests, 14 pass, 0 fail.

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
none

---

entry: 9
kind: evidence
record: plan-ledger
plan: kit-logic-testable-in-memory
action: execute
route: delivered
date: 2026-12-14
session: 573f846f-b505-4fee-b14a-a44e658cc890
authority: none needed
base: a40a7371b
summary: Extracted pure routing, next-step, correction, draft, item, check and plan-written decision cores in `govkit/bin/lib/action.mjs` behind the existing thin repository shells, and added in-memory `pure` tests over plain stage, plan, draft, ledger and item facts in the four named test files; the pure proof passes 21 tests with 0 failures.
task: 6
outcome: done
worker: tasks-20261214230002 · deepseek/deepseek-flash

## Done
- `govkit/bin/lib/action.mjs`: extracted and exported pure decision cores `nextDecision`, `reviewedPlanRefusal`, `draftHolds`, `planWrittenBasics`, `planWrittenVerdict`, `routesOfAction`, `routeNamed`, `routeWorkerOutRefusal`, `dispositionsOf`, `correctedTo`, `changedDraftKeys`, `routeCheckGate`, `startAdmission`, `draftPlanRefusal`, `readyItemChecks`, `openPlanDraft`, `openCheckGate`, and exported `itemsOf`; `nextOf`, `checkReviewedPlan`, `holdsOfDraft`, `checkPlanWritten`, `routeRun`, `startRun`, `draftPlanRun`, `readyToPlan` and `openRun` remain thin shells that gather the same git, filesystem, draft and worktree facts and keep the same route transitions and refusal messages.
- `tests/govkit/action-corrections.test.mjs`: renamed the existing in-memory `roundsSince` tests with the `pure` prefix and added `pure` tests for next-step routing, held and in-place states, reviewed-plan refusals, route lists and unknown routes, worker-out refusals, delivery dispositions and correction destinations; retained the real-git correction and routing tests.
- `tests/govkit/action-intent.test.mjs`: added `pure` tests for start admission, intent next decisions, item selection, draft-plan refusals and fresh-plan approval decisions; retained the real-git records-commit and worktree cases.
- `tests/govkit/check-route.test.mjs`: added `pure` tests for plan-written basics and verdicts, `--check` fingerprint gates and draft hold conditions over plain plan, draft and ledger facts.
- `tests/govkit/open.test.mjs`: added `pure` tests for ready item checks, plan-draft validation and open check gates; retained the real branch/worktree creation tests.

## Proof observed
- Command: `node --test --test-name-pattern="pure" tests/govkit/action-corrections.test.mjs tests/govkit/action-intent.test.mjs tests/govkit/check-route.test.mjs tests/govkit/open.test.mjs`
- Result: 21 tests, 21 pass, 0 fail · passed

## Differs from the task
no

## Actions that needed a yes
none

## What could be improved
none

## Findings
- [note] Most scratch-repository tests in these four files were retained as shell/wiring coverage; any further move of pure cases into `pure` tests can proceed without new production seams.

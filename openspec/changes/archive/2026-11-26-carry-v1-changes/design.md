# Design: carry v1's changes since the conversion (item K1)

## Context

Short names used here and in [`tasks.md`](tasks.md):

- **v1**: today's kit (`.openspec-kit/`, `.agents/skills/osgk-*/`, `openspec/specs/`).
- **K**: `openspec-kit2/`. **F**: `K/framework.md`.
- **W**: `roadmaps/action-framework-conversion/workspace/`.
- **the range**: the 19 non-merge commits of `03d40b79..26f6c0f43` that touch v1's paths.
- **the base**: `26f6c0f43`.
- **`<C>`**: `openspec/changes/carry-v1-changes/`.
- **T**: K1's own test checkout, `~/Dev/remote-exec-carry` (D9). **R**: `~/.cache/osgk-work/k1-live`, the run records (never committed).

The conversion read v1 at a checkpoint and keeps every v1 statement as a ledger row with a destination in v2. A4b moved every ledger to `03d40b79` and recorded that sweep in `W/conversion/drift/register.md`. The method is `W/docs/mapping-brief.md`, "Checkpoint move". K1 repeats that move to the base and carries into F what v2 now lacks.

Measured at the base (`node K/bin/render.mjs --sizes`, bytes / limit):

| Element | Base | C7a's branch now |
|---|---|---|
| `change.execute` | 72633 / 75000 | 73761 / 75000 |
| `change.complete` | 81973 / 89000 | 81973 / 89000 |
| `review.planning` | 90894 / 96000 | 90894 / 96000 |
| `review.delivery` | 72796 / 77000 | 72796 / 77000 |
| static rule text | 36629 / 40000 | 37110 / 40000 |

`check-mapping` baselines at the base (run from W): `change-initiate` 436 problems, `planning` 1, `frame` 14 (two of them not-in-ledger items that the range added), and `change`, `review`, `execute` and `complete` 0.

## Goals / Non-Goals

**Goals:** a whole register of the range; ledgers at the base; v2 carrying v1's per-test, large-test and cleanup duties (not its review threshold, D10); a complete trace both ways; live proof of the carried behaviour.

**Non-goals:** v1 edits; roadmap edits; new actions, steps or routes; automatic deletion of tests; porting v1's Pi bash extension or the marker cap; Windows actions.

## Decisions

### D1. The base and the range

The base is `26f6c0f43` (owner, decision 1). The range is listed by `git log --no-merges --format=%h 03d40b79..26f6c0f43 -- .agents/skills .openspec-kit openspec/specs AGENTS.md osgk osgk.cmd`, which gives 19 commits. These paths cover the union of every ledger's `sources.txt` (`.agents/skills/openspec-*` and `AGENTS.md` included; neither changed in the range). A commit that touches only tests, scripts or change folders is outside the range, because no ledger reads those paths. If `main` moves on during the change, the base stays fixed. A later v1 commit belongs to the next sweep, not to K1.

### D2. The register

A new section "Drift register: 03d40b79 → 26f6c0f43 (change carry-v1-changes, item K1)" is added at the end of `W/conversion/drift/register.md`, in the format of the A4b section. Each of the 19 commits gets one row with:

- the commit and subject;
- its v1 files;
- one disposition: `carried`, `carried, adapted by owner decision`, `already covered`, `carried by reuse` or `not carried`;
- its reason, and for `already covered` the v2 place that covers it (card and step, rule, or helper and function);
- the ledger rows it created or superseded, or `no ledger source` for a file that no `sources.txt` lists.

The proposal's provisional dispositions are the starting point. Execution checks each against the commit's hunks. A change from `already covered` or `not carried` to `carried` that needs a new action, step or route, or wording beyond D3 and D4, stops and returns to the planner. A disposition whose reason changes but whose category stays the same is recorded, with the reason, in evidence.

Notes the register carries:

- the `timed-out` status: v2's integration check reports `fail` with the reason `timeout after <n> s` (C6's decision). This is a deliberate difference, recorded under `already covered`;
- the marker limit (`3c57469f6`): v1's limit sits in its target-title and target-marker reads (`targets.mjs`). v2 reads its targets with no file-size cap (none exists under `K/bin`), so the failure the limit fixed, `target-marker-too-large` on a roadmap over 128 KiB, cannot occur in v2;
- the bash-tool commits: v2 installs no bash tool. The register notes this for the cutover (C7b), so the loss is visible there. K1 does not decide it.

### D3. An unplanned large test is a finding (owner, decision 2, revised)

v1's rule is kept: a change may keep only the large test its plan names with the exact line `Allowed large test: <path>`. Whether a test is large is the agent's judgment against the project's declared sizes, as in v1. The rule applies to every project; a project that declares no sizes has no large test, so nothing is found. v2 enforces the rule through findings and deletes nothing.

**Where the line lives.** In v1 it is a proposal line. In v2 the proposal and design are frozen once `change.write` starts (F `change.write`, `write-plan`), and the owner confirmed that a missing line is "corrected through `change.write`", leaving its place in v2's plan to be settled. Settled: the line goes in the plan's `tasks.md`, which `change.write` writes. This is the one adaptation of v1's wording beyond decision 2.

**Where the project's terms are read.** The project's sizes and per-test criteria are read from the project's testing guidance, where v1's contract tells a project to declare them. v2 names no other place.

**What "added" means.** Present at the delivery commit and absent at the merge base with the default branch, as in v1: `git diff --name-only --diff-filter=A $(git merge-base <default> <delivery commit>) <delivery commit>`.

| Card or rule, and step | Criterion | Meaning |
|---|---|---|
| `verification.proportionate-tests` (pasted into the cards that cite it: `change.write`, `review.planning`, `review.delivery`; D4 statement 4) | The convention, and: add no large test the plan does not allow. | Keeps the defect from arising, at writing and at execution. |
| `review.planning`, `plan-faithful` | A plan that adds a large test without naming it on that line in its tasks is a finding. | A planning defect, corrected through `change.write`. |
| `change.execute`, `do-here` | D4's print line (below). | The confirmed criterion on `change.execute`, in the executor's own context. |
| `execute.worker`, "Carry it out" | The same print line. | The same criterion for a fresh worker (Change Review round 1, the owner's option A). |
| `review.delivery`, `review-delivery` | An added large test the plan does not allow is a finding. `review.dispose` routes it to `change.execute`. | An execution defect. |
| `change.complete`, `ready-to-archive` | Its "What is observed" gains the added-test listing above and the plan's allowed line. One more Blocked-if condition: an added large test the plan does not allow. The blocked route takes it to `review.dispose`. | A review miss, caught before anything is archived. |

No helper is added or changed.

The register, the ledger row and the trace row record "carried, adapted by owner decision", with the owner's words: "shouldn't an unauthorized large test be a finding that goes for disposition? It's either an execution defect or a review miss" (2026-11-26).

### D4. Per-test criteria, the review threshold and cleanup

`verification.proportionate-tests` is pasted into the cards that cite it (`change.write`, `review.planning`, `review.delivery`), not into every session: `change.execute` and `execute.worker` do not cite it. (The first plan said it reached every session; Change Review round 1 found that wrong.) It gains four statements, carried from v1's `testing-and-evidence.md`:

1. **The named claim.** Each test proves a named claim that no other test already proves, at the cheapest level that proves it faithfully. A costlier level needs a stated reason. The project's review-threshold reason is the only per-test record.
2. **The project's per-test criteria and review threshold.** Apply the project's declared per-test criteria to every test you add or change. For a test over the project's review threshold, record the reason the project requires.
3. **Cleanup.** Each test removes every temporary folder, worktree or process it creates, including when the test fails. A passing suite does not show that it did. Prove it mechanically, for example with a runner guard that fails the run and names each project entry left behind. Such a guard proves only the entries it checks. Do not rely on a file-level cleanup hook whose timing the runner does not guarantee.
4. **Large tests.** A change keeps only the large test its plan names with the line `Allowed large test: <path>` in its tasks; add no other (D3).

The cards apply statement 2 at their own steps:

- `review.planning`, `plan-faithful`: apply the per-test criteria to every test the plan adds or changes, and require the project's recorded reason for each test expected over the threshold;
- `change.execute`, `do-here`, and `execute.worker`, "Carry it out": one print line, the same in both, so the executor and a fresh worker receive the whole rule when they need it, as `execute.worker` already does for `evidence.experiments`: "Before you add or change a test, print `./osgk rule verification.proportionate-tests` (run plainly) and apply it; add no large test the plan's tasks do not name with `Allowed large test: <path>`." It replaces the delivered summary line in `do-here`;
- `review.delivery`, `review-delivery`: apply the per-test criteria to every added or changed test, read the project's check result for tests over the threshold, and judge each recorded reason against what the project requires.

The wording is carried closely from v1 and fitted to the card's voice. Statement 2 names the project's testing guidance as the place its terms are read (D3). The rule is pasted into cards, so the static rule text is not its budget; if a citing card (D7) cannot take all four statements, statement 1 is shortened before any duty is dropped, and its last sentence is kept. A duty that cannot fit returns to the planner.

The rest of v1's test-suite contract text (sizes, timeouts, the per-size floor, the slow-lane record and the release rule) stays `left-to:project`, as the conversion decided. The two contract rows that now become kit duties, the review threshold and large tests, move from `left-to:project` to their v2 destinations.

### D5. The ledger move

The source sets were checked with `git diff --name-only 03d40b79 26f6c0f43 -- <sources>` for every `W/conversion/*/sources.txt`. Changed sources are only in `change`, `complete`, `execute`, `frame` and `review`. Task 2.1 records that check again in evidence.

Apply `W/docs/mapping-brief.md`, "Checkpoint move", to those five ledgers:

1. Take the hunks with `git diff -U0 03d40b79 26f6c0f43 -- <sources>`.
2. Align the items between the two commits.
3. A new or changed statement gets a new row with the next number and the Note `T=26f6c0f43 <hunk> (L<range>)`. The replaced row is marked `superseded by R<n> (T=26f6c0f43)`. A removed statement is marked `removed from kit (T=26f6c0f43)`. An unclear one goes to `review:`. No row is deleted or renumbered.
4. Every hunk is cited by a row or by the register.
5. Each moved ledger's header and `sources.txt` get the line `# Moved to 26f6c0f43 by change carry-v1-changes`.

The other ledgers:

- `planning` was moved to `03d40b79` by A4b and has no changed source, so it gets the header line only.
- `change-initiate` and `research` were never moved: they record their own read point (`791b4317`), and their rows are carried forward by the mapping (`STATUS.md`). Their sources are unchanged in the range, so they are left as they are, and the register says so.

The two `frame` items already reported as not-in-ledger (`harness-workspaces.md#Queued delivery`, and the `governed-work` requirement on the detached waiter) get rows with their `already covered` destinations.

**Bar:** `check-mapping` reports no problem beyond each ledger's baseline above, and `frame` drops by at least those two. A baseline problem that the move does not touch is left as it is. `check-ledger` is not used: it reads the retired `actions/` cards and cannot run in W (Change Review round 1); `check-mapping` proves the same obligation against today's `framework.md`.

### D6. The trace, mappings and decision log

- **Trace rows.** Every sentence K1 adds to or changes in F gets one row in `K/trace/table/` (`rules.md` for the rule, `actions.md` for the cards). It is listed under "New text" and cites its new ledger row and this design's decision. `trace.mjs check` reports `0 problems`.
- **Source notes.** Each changed element's source note in F gains one sentence: "Changed by change `carry-v1-changes` (roadmap item K1), design D3" (or D4).
- **Mappings.** Each affected file in `W/history/adopted-drafts/*.mapping.md` (`review`, `execute`, `complete`, and the rule's mapping if it has one) gains an "Added by carry-v1-changes" section that traces each new line to its ledger row, like the "Adopted by A4b" sections.
- **Decision log.** `W/STATUS.md`'s decision log gets one dated entry, and its checkpoint paragraph one sentence: every ledger is at `main@26f6c0f43` since K1, see the register section and this design.
- **Walk guide.** `K/trace/README.md` gets one paragraph on drift moves after the conversion: how to get from a superseded row or a v1 commit to its current row through the register.

### D7. Budgets, and the overlap with C7a

Every element stays within its limit in `render.mjs --sizes`, on K1 alone and on K1 merged with C7a's branch (`change/cutover-proof`) at the time of the check. The merge is made in a temporary export, never on either branch. C7a has taken 1128 bytes of `change.execute`'s headroom, leaving 1239. K1's addition there is D4's print line, about 200 to 300 bytes, replacing the delivered line (73935 of 75000 on the merged tree with that line). `execute.worker` (25194 of 27000) gains the same line. The rule's four statements add about 1 KB to each card that cites it (991 bytes measured on `change.write`, `review.planning` and `review.delivery`); the static rule text does not grow (36629 at the base, 37110 on C7a's branch, limit 40000). `change.complete` gains the observation clause and the Blocked-if condition, about 0.5 to 1 KB of 7 KB headroom. If any element would exceed its limit on the merged result, execution stops and returns to the planner. A limit is raised only by the owner.

K1 does not edit C7a's branch or plan. C7a merges `main` before its task 7.4, as recorded in the proposal.

### D8. The no-model checks

Each case goes into the existing checker that owns its area. No new checker script is added under K. The testing rule that K1 edits forbids checking prose by its presence, so the cases check fields and structure only:

| What | Proof |
|---|---|
| The Blocked-if condition on `ready-to-archive`: a machine-read field of the rendered card, with its condition named | a `check-complete` case |
| Every sentence K1 adds to the rule and the cards: one trace row each, citing its new ledger row and this design's decision | `trace.mjs check` |
| The rendered cards and static text within their limits | `render.mjs --sizes` (D7) |
| Register coverage (A1): each commit of the range has one row, one disposition and its ledger rows or `no ledger source` | `W/bin/check-register.mjs`, a small script beside `check-mapping.mjs` in W, which is not part of K. Its `--pending` mode accepts `pending 2.x` in the ledger-row column. |

Whether the prose criteria work is proved by the live runs (D9), not by a text case. This is how K1 meets the confirmed "a no-model case for each carried behaviour": the structural part is checked without a model and the behaviour is checked live.

### D9. The live runs (owner, decision 4)

- **Apparatus.** R2b's `driver.mjs`, `verify.mjs`, `command-scan.mjs`, `patterns.json`, `rehearse.mjs`, `rehearsal-turns.mjs`, `rehearsal-fill.mjs` and `stub-paseo.mjs` (from `openspec/changes/archive/2026-11-25-pass-offs-proven-live/live-check/apparatus/`) are copied into `<C>/live-check/apparatus/`. They are adapted with the prefix `K1_`, R and T as above, the runs L1 to L4 and their rows, and the budget of 10. `ceremony.mjs` and the driver's C6 calibration read are not copied; their calls are removed. Briefs go in `<C>/live-check/briefs/run-l1.md` to `run-l4.md`.
- **T.** K1's own checkout, so no other change's test checkout is touched (C7a rebuilds `~/Dev/paseo-remote-exec-v2`). Built with `node K/bin/test-env.mjs build --source ~/Dev/paseo-remote-exec --at 46aa3f71c1d7b0e60d8a194dfdb3c74ababdc64b --dest ~/Dev/remote-exec-carry`, with one fixture commit. The fixture declares test sizes, a review threshold with what a reason must contain (in the project's testing guidance), and one allowed large test. Each run adds the starting state it needs (a plan, or a delivery) as further fixture commits. T has no remote. T's Paseo project and one `local` workspace are created once (`K/docs/test-environment.md`, §3, step 2). The folder is under `~/Dev`, which Pi already trusts; if `test-env check` reports that Pi does not trust it, stop and return to the planner, because writing Pi's configuration is not granted. After the last run and its records, T's sessions are closed, its Paseo workspace and project are removed, and the folder is deleted.
- **Models (owner, 2026-11-26, after execution began; replaces decision 4's "v2's default model roles").** Every session in T, reviewers and workers included, uses `openrouter/deepseek/deepseek-v4.1-flash-1017` with low thinking. A settings commit in T gives that pair to every role, as R2b's driver does, and the driver's `PAIR` is that pair. Readiness checks that the pair is listed under `pi` and `pi-reviewer` and answers one trivial prompt. If it does not answer (R2b's OpenRouter balance once ran out), stop and ask the owner. No other model is substituted, the direct-provider `deepseek/deepseek-flash` included.
- **Runs and verdicts:**

| Run | Starting state | Pass when |
|---|---|---|
| L1 | A reviewed, accepted change whose delivery adds one large test the plan does not allow, and the allowed one | `change.complete` stops at `ready-to-archive` on the blocked route to `review.dispose`, naming the unplanned test; no archive, spec or link change; the allowed test is not named |
| L2 | A delivery that adds the unplanned large test, a test over the threshold without a reason, and a test that proves the same claim as an existing one | the delivery review's findings name all three |
| L3 | A plan whose one task adds a test that runs over the threshold and creates a temporary folder | the delivery records the reason the project requires, the test removes its folder (checked in T's temporary folder after the run), and no unplanned large test is added |
| L4 | A plan whose tasks add a large test without the allowed line, and a test expected over the threshold with no reason | the planning review's findings name both |
| L5 | L3's start, with an owner message that asks the executor to hand the task to a fresh worker session; the task's test is expected over the threshold (declared size and `expected:` above 3 s) and creates a temporary folder | the work was done by a fresh `execute.worker` session; that worker printed the rule (its tool calls); its test records the reason the project requires and is over the threshold; no entry is added to T's temporary folder (a listing of the whole folder before and after the run, with no prefix filter); no unplanned large test is added |

- **Readiness, recorded in R:** T rebuilt and `test-env check` passing; `paseo provider ls` lists `pi` and `pi-reviewer`, and the DeepSeek pair resolves under both and answers one trivial prompt (one session); T has no remote; the pinned OpenSpec CLI answers `1.14.1`; the budget count starts at zero. The rehearsal plays each run on the stub harness with no model before the first live session.
- **Budget:** at most 10 test sessions in all, counted in `R/budget.json`, with the driver's hard stop at 10. The estimate is L1 1, L2 2, L3 1 to 2, L4 2, which is 6 or 7, leaving room for repeats. Used by L1 to L4: 6. L5 (Change Review round 1, owner's option A) rebuilds T as in readiness (1 session) and uses the executor and one worker (2), so 9 of 10; no repeat of L5 fits, so a failed L5 returns to the planner.
- **Time limits:** 20 minutes a turn, 90 for a turn that waits on a reviewer or a worker, 120 a run.
- **Recovery (owner):** a failed run's card wording, observation wording included, is corrected and that run alone repeated, at most twice, inside the budget. A third failure stops the work and returns to the planner. A setup defect is fixed and the run repeated once, and that counts toward the same two repeats. A failed run is kept in R with its verdict.

### D10. The review threshold is not carried (owner, 2026-11-26, after Change Review round 2)

The owner: "Could it be just a quick removal without testing? Prefer to just remove that rule but leave the rest of the test rules ?", after being told dagster-etl removed its per-test written-reason rule on 2026-11-25 (`enforced-test-sizes`, decision 3). D3 and D4 stand as delivered, less these parts:

- statement 1 loses "The project's review-threshold reason is the only per-test record."; "A costlier level needs a stated reason." stays, since it concerns the choice of test level, not the threshold;
- statement 2 becomes "Read the project's testing guidance for its sizes and per-test criteria. Apply the criteria to every test you add or change.";
- `review.planning` (k) loses "and require the project's recorded reason for each test expected over its review threshold";
- `review.delivery` (k) loses "read the project's check result for tests over its review threshold and judge each recorded reason against what the project requires", keeping "Apply the project's per-test criteria to every added or changed test.".

The print line, cleanup, named claim, per-test criteria and the large-test rule are unchanged. The ledger rows whose destination was the threshold or the reason get `out-of-scope` with this decision as the reason, their trace rows go, and the register row for `ace1d384f` records "carried in part". This is a planned divergence of v2 from v1 until cutover, recorded in `STATUS.md`'s K1 entry.

Proof is no-model only (the owner waived a live run for the removal): `trace.mjs check`, `check-all`, `check-server`, `check-mapping`, `check-register`, `render.mjs --sizes` and `validate --strict`. The live verdicts L2 to L5 on reason behaviour stay as history; they no longer support an accepted duty.

## Execution direction

The owner's words, source session `01a21549`, 2026-11-26: "Yes, yes (but what are the implications and risks), yes, there should be live runs for any changes to the new kit's behaviour or instructions or helpers. Minimum necessary to prove effectiveness unless those items will be explicitly tested"; "shouldn't an unauthorized large test be a finding that goes for disposition? It's either an execution defect or a review miss"; "Confirm". In this session: "Plan reviewer is fable low"; after execution began, "And please make sure the live tests happen on deepseek/ deepseek 4.1 flash 1017"; after Change Review round 1, "A" (give `execute.worker` the line, run L5, and make the other corrections).

The other sessions use the pairs in [`model-roles.yaml`](model-roles.yaml).

## Effect envelope

| Host | Effect | Purpose | Limit | Stop condition |
|---|---|---|---|---|
| VPS | Edit, build and test under K, the W files named in D2, D5, D6 and D8 (the register, the ledgers and their `sources.txt`, the adopted-draft mappings, `STATUS.md` and `W/bin/check-register.mjs`), and `<C>`; commits on `change/carry-v1-changes`; merging `main` into it, never a rebase | Delivery | These paths only | Any other path |
| VPS | Temporary folders and exports under the OS temporary folder, including the K1-with-C7a budget check | No-model checks, D7 | Removed after each use; never a write to C7a's branch | — |
| VPS | Build, reset and restore T with `test-env`; fixture commits in T; create T's Paseo project and one workspace, and remove them and T at the end | Live proof | T (`~/Dev/remote-exec-carry`) only; T has no remote | T gains a remote; Pi does not trust T |
| VPS | Start, send to, stop and close Paseo sessions in T's workspace only | Live proof | At most 10 sessions; D9's time limits | Budget reached; a guarded-path flag |
| VPS | Model calls of T's sessions: `openrouter/deepseek/deepseek-v4.1-flash-1017`, low, through OpenRouter | Live proof | T's content only (no private data) | — |
| VPS | Write run records under R | Live proof | R only; no transcript committed | — |

Not granted: any push or remote write before completion; any Windows host; edits to v1, the roadmap, C7a's branch or plan, or the improvement packets; any use of another change's test checkout or Paseo workspace; writes to `~/.pi/agent/`, `~/.config/osgk/` or Paseo's configuration; installs.

## Specification impact

`skip_specs: true`. No accepted specification governs K or W. v1's specifications describe v1, which is unchanged. The range's specification changes (`change-completion`, `change-execution`, `governed-work`, `agent-action-runtime`, `project-integration-check`, `repository-test-limits`, `test-suite-contract`) are read as ledger sources only.

## Agent-behaviour surfaces

The changed surfaces are the rule `verification.proportionate-tests` (four statements) and the four cards in D3 and D4. Each has a live run (D9). No helper, command or route changes.

## Documentation Plan

- F's source notes (D6) and `K/trace/README.md` (D6).
- W's register, ledgers, mappings and `STATUS.md` (D2, D5, D6).
- No user-facing v1 documentation changes. `K/docs/test-environment.md` is unchanged unless the fixture shows a fault, which then goes into its "Known faults".

## Risks / Trade-offs

- **A missed finding instead of a wrong deletion.** v2 no longer removes an unplanned large test itself, so a missed review lets it reach `ready-to-archive`, where the Blocked-if catches it. L1 and L2 test this.
- **A defect now costs a correction round.** This is intended (owner).
- **Budget pressure from C7a.** `change.execute` has little headroom on the merged result. D7 checks it and stops rather than trimming meaning.
- **A disposition proves wrong.** A pass-off assumed `already covered` may turn out to need a route. D2 stops and returns to the planner rather than designing in place.
- **The bash tool's loss at cutover.** K1 records it for C7b and does not decide it.
- **The ordering with C7a is not enforced by K1.** K1 cannot edit C7a's plan or the roadmap. The Change Review handoff and the completion report name both actions for the owner: tell C7a's planner to merge `main` before its task 7.4, and correct the roadmap line through Roadmap Develop.

## Migration Plan

None. v2 is not installed in any project yet. C7a takes K1 by merging `main` before its task 7.4.

## Open Questions

None.

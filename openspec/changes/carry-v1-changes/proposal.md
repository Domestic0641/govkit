# Proposal: carry v1's changes since the conversion into v2 (item K1)

## Why

The conversion's last drift sweep moved every ledger to `main@03d40b79` (change `adopt-remaining-drafts`, item A4b). Since then 19 commits have changed today's kit (v1): 25 files, 967 lines added and 196 removed. None of them has reached the new kit (v2, `openspec-kit2/`). Where v1 now has behaviour that v2 lacks, the cutover proof (item C7a) would compare v2 with a kit it does not match, and the trace from v2 back to v1 would stop at an old checkpoint.

## Origin and roadmap trace

- **Roadmap:** `roadmaps/action-framework/roadmap.md`, item K1 "Carry v1's changes since the conversion", as published at `origin/main@26f6c0f43`, and the principle "Track v1 until cutover". C7a depends on K1. The roadmap is not edited by this change.
- **Ordering, recorded here (owner-confirmed: the "Order" bullet of the meaning in source session `01a21549`, row 88, confirmed at row 120):** K1 reaches `main` first, and C7a merges `main` before its task 7.4 (the briefs). The roadmap line saying K1 "merges C7a's result each time C7a integrates" has the order reversed. This proposal records the correct order for both changes; a roadmap correction belongs to a separate Roadmap Develop lane. K1 cannot edit C7a's plan or the roadmap, so its Change Review handoff and completion report name both actions for the owner.
- **Base:** `26f6c0f43` (decision 1). The range is `03d40b79..26f6c0f43`, the kit's paths only, merges excluded.
- **Improvement packet scan:** no packet is used. `live-check-design-lessons` informs the live-run apparatus, as it did for R2b, but its content is not changed and it is not dispositioned. `area-based-test-selection` is unrelated.

## Confirmed meaning

The owner confirmed this meaning on 2026-11-26 ("Confirm") in source session `01a21549-bb3c-7124-b4d8-4e1466090c71`, row 120, after answering four decisions and revising decision 2. In this planner session the owner then set the plan reviewer to Fable 5.2 low.

1. **The register.** Every one of the 19 commits gets exactly one disposition in a new section of the conversion's drift register: carried, already covered, carried by reuse, or not carried. Each disposition has its reason and its ledger rows. The dispositions below are provisional; execution checks each one against its hunks.
2. **Coverage from the new kit to the old.** The walk from any v2 sentence back to its v1 commit, and from any v1 commit forward to where it went in v2 or why it did not, stays complete:
   - each affected ledger moves to the base by the checkpoint-move method;
   - every sentence K1 adds or changes in `framework.md` gets a trace row that cites its ledger row;
   - each affected adopted-draft mapping gains an "Added by carry-v1-changes" section;
   - K1's decisions are numbered decisions of its design, cited by `framework.md`'s source notes;
   - the conversion's decision log (`STATUS.md`) gets one dated entry pointing to the register section and this design;
   - `openspec-kit2/trace/README.md` gets one paragraph on drift moves after the conversion.
3. **Decision 2 (revised by the owner):** an unplanned large test is a finding that goes for disposition, either an execution defect or a review miss. v2 does not delete it, unlike v1's Change Complete. The rule is carried as criteria on four cards and in the pasted testing rule (design D3). A planning defect is corrected through `change.write`, so v1's `Allowed large test: <path>` line goes in the plan's tasks, which `change.write` writes; the owner left that place to be settled.
4. **Decision 3:** the register, ledgers and mappings stay in the conversion workspace.
5. **Decision 4:** live runs L1 to L4 prove the carried behaviour, using at most 10 test sessions; after Change Review round 1 the owner added L5, the delegated-worker path (option A, 2026-11-26). By the owner's later direction (2026-11-26), every test session runs on DeepSeek V4.1 Flash 1017 (`openrouter/deepseek/deepseek-v4.1-flash-1017`, low), not on v2's default model roles. They run on the VPS only. A failed run is corrected and repeated at most twice, then the work stops and returns.
6. **Decision 5 (owner, 2026-11-26, after Change Review round 2):** v2 does not carry v1's review threshold or its recorded per-test reason, following dagster-etl's `enforced-test-sizes` (decision 3 there). The rest of the carried test rules stay. The removal has no live run (waived by the owner); the no-model checks still run. v1 keeps the rule until cutover. The owner's words: "Could it be just a quick removal without testing? Prefer to just remove that rule but leave the rest of the test rules ?"
7. **No specification deltas** (`skip_specs: true`). No accepted specification governs `openspec-kit2/`, as for C6.

### Provisional dispositions

Confirmed as provisional with the meaning above; execution verifies each (design D2).

| v1 change (commits) | Disposition | Reason |
|---|---|---|
| Per-test criteria and review threshold (`ace1d384f`) | Carried in part (the review threshold and its recorded reason not carried, owner, 2026-11-26) | v2's planning review, execution and delivery review do not apply a project's per-test criteria or review threshold, and v2 lacks the named-claim rule. |
| Large-test rule at Change Complete (`48d9a1978`, `f5d1108d4`, `a093c0ee7`) | Carried, adapted by owner decision | v2 has no such rule. It becomes a finding instead of a deletion (decision 2). |
| Lock-wait timeout, 300 s default, 600 s ceiling (same commits) | Already covered | C6 ported the integration check after this landed. v1's `timed-out` status is C6's deliberate `fail` with reason `timeout after <n> s`. |
| Temporary-folder cleanup (`203b6fcab`) | Carried (the testing rule) | v2's testing rule has no cleanup duty. v2's `integrate` builds trees without a temporary worktree, so the helper fix has nothing to carry (to verify). |
| Pass-offs: `planner-return-delivery` (`6a1e3f979`, `68dae4314`, `22da9a2ba`) and `executor-blockers-reach-planner` (`01b95db65`, `9b2508101`) | Already covered (to verify) | v2 queues delivery to a busy session, keeps one planner per target, and gives the executor a blocked route instead of asking the owner. |
| Integration check in a private repository (`8b31629b0`, `cfd7238ee`, `6f670a46a`, and the doc commit `001383614`) | Already covered by design | v2 runs the check in a linked worktree of the real repository and has no temporary object store. |
| Bash tool text and timeout report (`e9df4c493`, `690ae05a1`, `c963dc701`, `2dcb741e7`) | Not carried | They live in v1's Pi bash extension, which v2 does not install. |
| 1 MiB target-marker limit (`3c57469f6`) | Not carried | v2 reads its targets with no file-size cap, so the failure the limit fixed (`target-marker-too-large` on a roadmap over 128 KiB) cannot occur in v2. |

No commit is provisionally "carried by reuse", because v2 ports v1's helpers rather than calling them. The category stays in the register.

## What Changes

- **Register:** a section "Drift register: 03d40b79 → 26f6c0f43" in `roadmaps/action-framework-conversion/workspace/conversion/drift/register.md`.
- **Ledgers:** the checkpoint move of the affected ledgers (`change`, `execute`, `review`, `complete`, `frame`) and a header move for the others, under `workspace/conversion/`.
- **v2 text** (`openspec-kit2/framework.md`):
  - the rule `verification.proportionate-tests` gains the named-claim sentence, the per-test criteria, the cleanup duty and the large-test rule (the review threshold and its reason removed after Change Review round 2, decision 6);
  - `review.planning` and `review.delivery` gain the per-test criteria and the large-test criterion;
  - `change.execute` (`do-here`) and `execute.worker` ("Carry it out") gain one line that prints the rule before a test is added or changed, and the large-test criterion;
  - `change.complete`'s `ready-to-archive` gains the added-test observation and one Blocked-if condition.
- **Trace and history:** trace rows, `trace/README.md`, the mappings' "Added by carry-v1-changes" sections, and the `STATUS.md` decision-log entry.
- **Proof:** a no-model case for the Blocked-if field, the trace check for every new sentence, a register coverage check, and live runs L1 to L5 for the behaviour.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `skip_specs: true`: no accepted specification under `openspec/specs/` governs `openspec-kit2/` or the conversion workspace, and v1's behaviour and specifications are unchanged.

## Boundaries and non-goals

- No edit to v1 (`.openspec-kit/`, `.agents/skills/osgk-*/`, `openspec/specs/`).
- No roadmap text or status edit, and no edit to C7a's plan or branch.
- No new action, step or route in v2. Large tests are not deleted automatically.
- No Windows host action.
- No porting of v1's Pi bash extension (v2 installs no bash tool) or the marker cap (v2 has no size-capped read).

## Impact

- `openspec-kit2/framework.md`, `openspec-kit2/trace/`, and the checkers under `openspec-kit2/bin/`.
- `roadmaps/action-framework-conversion/workspace/` (register, ledgers, mappings, `STATUS.md`). These are evidence and history files, not roadmap text.
- C7a: merges K1 before its task 7.4. Both changes edit `framework.md`. The card budgets must hold for the merged result (design D7).

## Evidence and Acceptance Plan

### Automated Evidence

- **A1 Register coverage.** A check lists the 19 commits of the range and confirms each has one disposition and its ledger rows in the register section.
- **A2 Ledgers.** `check-mapping` reports no problem beyond each ledger's recorded baseline (design D5). Every new ledger row has a destination or a reason.
- **A3 Trace.** `node openspec-kit2/bin/trace.mjs check` reports `0 problems`. Every carried sentence's row cites a new ledger row.
- **A4 Cards.** `check-all` passes, and `check-server` reports 0 problems. A `check-complete` case shows the new Blocked-if condition on `ready-to-archive`. The prose criteria are not checked by text presence (design D8); A3 traces them and L1 to L4 prove them.
- **A5 Budgets.** `node openspec-kit2/bin/render.mjs --sizes` reports every card, the static rule text and the reference sizes within their limits, on K1 alone and on K1 merged with C7a's current branch.
- **A6 Verified dispositions.** Each "already covered" disposition has a per-hunk table, v1 statement to v2 location; each "not carried" one cites the absent surface and its reason.

### Live proof

| Run | What it proves | Sessions |
|---|---|---|
| L1 `change.complete` | A delivery with an unplanned large test is blocked at `ready-to-archive` and routed to `review.dispose`. Nothing is archived. | 1 |
| L2 `review.delivery` | It flags the unplanned large test, a test over the threshold without a reason, and a test that proves the same claim as another. | 1, plus its reviewer |
| L3 `change.execute` | The executor records a reason for a test over the threshold, removes its temporary folders, and adds no unplanned large test. | 1, plus a worker if it delegates |
| L4 `review.planning` | It flags a plan whose tasks add a large test without the allowed line, or a test expected over the threshold without a reason. | 1, plus its reviewer |
| L5 `execute.worker` | A fresh worker prints the rule, records the reason for a test over the threshold, leaves nothing in the temporary folder, and adds no unplanned large test. | 1 readiness, the executor and one worker |

### What follows a result

A failed run's card wording, observation wording included, is corrected and that run alone repeated, at most twice. A third failure, a disposition that needs a new action, step or route, or a design choice not settled here stops the work and returns it to the planner (Change Update).

### Human Acceptance

The owner accepts the register's dispositions, the carried wording and the live-run verdicts at Change Review.

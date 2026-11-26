# Plan Review: carry-v1-changes

## Round 1

### Preflight

- **Entry:** automatic, from Change Initiate in the planner session (Paseo agent `0048cb9d`), on 2026-11-26.
- **Placement:** branch `change/carry-v1-changes`, base `26f6c0f43` (local `main` and `origin/main`), plan checkpoint `72374790a`, worktree `/home/ubuntu/.paseo/worktrees/2zzjpg1o/carry-v1-changes`, clean.
- **Complete-plan readiness: ready.**
  - `openspec status`: proposal, design and tasks are done, specs skipped (`skip_specs: true`); `isPlanningComplete` true; `validate --strict` passes.
  - One Evidence and Acceptance Plan (proposal: A1 to A6, L1 to L4, Human Acceptance) and one Documentation Plan (design).
  - No delta. The range's v1 specifications are read as ledger sources only (design, "Specification impact").
  - Task ledger: 6 groups, 19 tasks.
- **Setup defect corrected before dispatch.** The first `start --kind plan` refused with `profile-invalid:duplicate-workflow`: the overlay mapped `osgk-change-execute` to `executor` while the kit's `worker` role still held it. Overlay layers replace a supplied role's workflow list only (`harness-workspaces.md`, "Merge and validate"). Commit `268cce140` (`update:`) adds `worker` with `osgk-change-complete` only and `change-reviewer` with Change Review on the kit's default planner pair, which the overlay already said Change Review and Change Complete keep. `profile` then resolved every role. No meaning changed.
- **Practice archive:** `openspec-archive-rehearsal.mjs --change carry-v1-changes --target-ref main` returned `passed`, with no paths and no whitespace findings.
- **Coverage:** `new`. **Rigor:** Focused. The change edits v2's card and rule text and runs up to 10 paid live sessions, only in a test checkout with no remote. K is not normative and is not installed in any project.
- **Stage 1:** isolated, through `session-handoff.mjs start --kind plan --coverage new --round 1`, at `268cce140`.
  - Pair from the change's `plan-reviewer` role (owner, "Plan reviewer is fable low"): requested and observed `claude-bridge/claude-fable-5-2`, `low`.
  - `paseo-session: contained (pi-reviewer)`, session `a697fc7d`. Post-check `completed`. It cannot detect pushes, writes outside the reviewed worktree, or changes to other branches, worktrees or the stash.

### Stage 1 result

Twelve Review Findings (RF1 to RF12) and a Limitations section. The reviewer could not run git or the checkers, and took the owner's words and measurements as recorded.

### Stage 2 checks made in this session

- F `change.write`, `write-plan` (`framework.md:691`): the proposal and design are frozen there (RF1).
- `git diff --name-only 03d40b79 26f6c0f43 -- <sources>` for every `W/conversion/*/sources.txt`: changed sources only in `change`, `complete`, `execute`, `frame` and `review`; none in `planning`, `change-initiate` or `research`. `.agents/skills/openspec-*` and `AGENTS.md` are unchanged in the range. `change-initiate` and `research` carry no "Moved to 03d40b79" line; `planning` does (RF4).
- `review.planning` and `review.delivery` already reference `verification.proportionate-tests` (`framework.md:1093`, `:1212`); the rule is pasted (RF2, RF5).
- v1's limit (`3c57469f6`) is in `targets.mjs`, the target-title and target-marker reads. No file-size cap exists under `K/bin` (RF7).
- The ordering is the "Order" bullet of the meaning the owner confirmed (source session `01a21549`, row 88, confirmed at row 120) (RF8).
- `command-scan.mjs:65` imports `patterns.json`; `driver.mjs` runs `ceremony.mjs` (RF9).
- `render.mjs --sizes` at the base: static rule text 36629 / 40000, `change.execute` 72633 / 75000 (RF11).
- Spot check of RF6: the lock wait and ceiling are at `K/bin/lib/integration-check.mjs:15–16, 90–117`.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
|---|---|---|---|
| RF1 the allowed-line convention and its route | Accepted. The owner left the line's place in v2's plan to be settled and confirmed that a missing line is corrected through `change.write`. Settled: the line goes in the plan's tasks, which `change.write` writes, and the pasted rule states the convention. | Plan correction within confirmed meaning | Change Update, bounded |
| RF2 workers get no large-test criterion | Accepted. The pasted rule carries the large-test sentence, so it reaches workers. | Plan correction | Change Update, bounded |
| RF3 no observation for `ready-to-archive` and the criteria | Accepted. D3 names the comparison command and where the project's sizes and criteria are read; task 5.5 allows observation wording. | Plan correction | Change Update, bounded |
| RF4 the ledger set | Accepted. D5 lists the verified source sets, leaves `change-initiate` and `research` unstamped with the reason, and task 2.1 records the per-set diff. D1's paths are the union of the source sets. | Plan correction | Change Update, bounded |
| RF5 D8 contradicts the rule it edits | Accepted. The Blocked-if line gets a field case; the prose criteria and rule statements are proved by the trace check and the live runs, not by text presence. This applies the testing rule to the confirmed "a no-model case for each carried behaviour", proving the same obligation; the handoff names it for the owner. | Test-method correction within confirmed meaning | Change Update, bounded |
| RF6 "already covered" verified without a standard | Accepted. Task 1.2 requires a per-hunk table, v1 statement to v2 location or gap. | Plan correction | Change Update, bounded |
| RF7 the marker reason | Accepted. Reason: v2 reads its targets with no file-size cap, so the failure the limit fixed cannot occur. | Plan correction | Change Update, bounded |
| RF8 the ordering | Partly accepted. Owner approval exists (row 88's "Order" bullet, confirmed at row 120); the proposal now cites it. No durable follow-up mechanism is authorized here, so the Change Review handoff and the completion report name both actions for the owner: tell C7a's planner, and a Roadmap Develop lane for the roadmap line. | Plan correction | Change Update, bounded |
| RF9 the apparatus copy list | Accepted. `patterns.json` is copied; `ceremony.mjs` and the C6 calibration read are removed. The packet `live-check-design-lessons` stays advisory and unchanged. | Plan correction | Change Update, bounded |
| RF10 group 1 cannot end clean | Accepted. `check-register --pending` is the group-1 bar; the full mode from task 2.4. | Plan correction | Change Update, bounded |
| RF11 budget and applicability figures | Accepted. D7 restates the estimate with the base's static size; D3 says the rule applies to every project, and one that declares no sizes has no large test, as in v1. | Plan correction | Change Update, bounded |
| RF12 the shared test checkout | Accepted. K1 builds its own T in a separate folder with its own Paseo project and workspace, inside the confirmed envelope ("the test checkouts and the Paseo test sessions and workspaces they need, removed afterwards"), and removes them at the end. | Plan correction within confirmed envelope | Change Update, bounded |

No correction changes the outcome, requirements, boundaries, acceptance criteria or effect envelope. Expected coverage of the next round: `bounded`.

## Round 2

### Preflight

- **Entry:** return from Change Update (bounded corrections for RF1 to RF12), commit `d4548438e`, same planner session.
- **Placement:** branch `change/carry-v1-changes`, base `26f6c0f43`, clean at `d4548438e`.
- **Complete-plan readiness: ready.** `validate --strict` passes; `isPlanningComplete` true; task ledger 6 groups, 20 tasks (5.6 added).
- **Practice archive:** `passed`, no paths, no whitespace findings.
- **Coverage:** `bounded` (count 1, round 2). Every correction keeps the confirmed outcome, boundaries, acceptance and envelope. **Rigor:** Focused. **Stage 1:** context-integrated in this session, as a bounded return requires.

### Stage 1 result (context-integrated)

Each RF1 to RF12 correction was checked against the corrected proposal, design and tasks, and a search was made for leftovers of the old wording (three statements, the proposal line, `do-here` statement 2, the shared T). All corrections are carried. One defect was exposed:

- **R2-1.** The effect envelope's delivery row allowed only "files named in D2 to D6" in W, but D8 names `W/bin/check-register.mjs`, and D6 names `STATUS.md` and the mappings by name only in passing. The executor could not write the register checker inside the envelope as written.

### Stage 2 dispositions

| Finding | Disposition | Class | Route |
|---|---|---|---|
| R2-1 the envelope's W paths | Accepted. The row now lists the W files of D2, D5, D6 and D8 by name. The confirmed meaning already places these records in the conversion workspace (decision 3). | Plan correction within confirmed meaning | Change Update, bounded |

Expected coverage of the next round: `bounded`.

## Round 3

### Preflight

- **Entry:** return from Change Update (R2-1), commit `5001aa6d3`, same planner session.
- **Placement:** branch `change/carry-v1-changes`, base `26f6c0f43`, clean at `5001aa6d3`.
- **Complete-plan readiness: ready.** `validate --strict` passes; `isPlanningComplete` true; task ledger 6 groups, 21 tasks (round 2's "20" was a miscount).
- **Practice archive:** `passed`, no paths, no whitespace findings.
- **Coverage:** `bounded` (count 1, round 3). **Rigor:** Focused. **Stage 1:** context-integrated.

### Stage 1 result (context-integrated)

The envelope row now names every W path that D2, D5, D6 and D8 write, and no other row changed. No new defect.

### Stage 2 result: stable

No item needs disposition or correction.

**Acceptance preview.**

- A1 register coverage, A2 ledgers, A3 trace, A4 cards (`check-all`, `check-server`, the Blocked-if case), A5 budgets on K1 alone and merged with C7a, A6 verified dispositions: each has a named command or table and a pass condition the executor can record.
- L1 to L4: each has a starting state, a pass row and a session estimate inside the budget of 10, with D9's recovery terms.
- Human Acceptance: the owner accepts the dispositions, the carried wording and the live verdicts at Change Review. Nothing is accepted here.

**For the owner.** Two corrections apply the confirmed meaning in a way worth seeing: the `Allowed large test: <path>` line goes in the plan's tasks, because v2 freezes the proposal before `change.write` (RF1); and the prose criteria are proved by the trace check and the live runs instead of text-presence cases, which the testing rule forbids (RF5).

**Execution authority.** The confirmed meaning covers planning; no recorded owner direction yet approves starting Change Execute. The stable plan returns to the owner for that approval.

### Execution approval

On 2026-11-26 the owner was told the plan is stable and asked whether to start Change Execute with Sonnet 5.5 medium. The owner asked whether DeepSeek would do as executor, was advised to keep Sonnet 5.5 medium, and replied "Approve". This approves Change Execute of this stable plan (`0c2b17e49`) on the overlay's `executor` pair, with the effect envelope and the live-run budget the design records.

## Round 4

### Preflight

- **Entry:** owner direction during Change Execute (group 2 under way), 2026-11-26: "And please make sure the live tests happen on deepseek/ deepseek 4.1 flash 1017". Owner direction starts a new count.
- **Placement:** branch `change/carry-v1-changes`, clean at the executor's last commit before this one.
- **Correction:** protected meaning (decision 4's model choice for the live runs), made by the owner's own direction, applied as a bounded Change Update in the planner session: design D9 (Models, readiness), the effect envelope's model row, Execution direction, proposal item 5, task 5.2's proof, and the overlay's `live-check` role.
- **Pair:** `openrouter/deepseek/deepseek-v4.1-flash-1017`, low, the exact model named; listed under `pi` (`paseo provider models pi`). Thinking low as in R2b, the owner naming none. The direct-provider `deepseek/deepseek-flash` is not substituted.
- **Coverage:** `bounded` (count 1, round 1 of this count). **Rigor:** Verification. **Stage 1:** context-integrated.

### Stage 1 result (context-integrated)

The changed lines agree with each other and with the unchanged budget, runs and recovery terms. Groups 1 to 4 do not use the pair. No new defect.

### Stage 2 result: stable

Execution continues under the owner's approval with this direction. The executor reads D9 before group 5.

## Round 5 (new count after owner direction at Change Review)

### Preflight

- **Entry:** Change Review round 1 (`findings.md`) routed RF1, RF2 and RF9 here as possible plan changes, with RF4's live-proof gap. The owner chose option A: "A" (2026-11-26), with the question "what tiger rules is the worker not receiving?" (read as testing rules), answered in the planner session: `verification.proportionate-tests`, all ten paragraphs; the worker receives `build.coding`, `docs.quality`, `recovery.bounded`, `verification.by-risk`, `verification.observable-completion`, `evidence.validate-relative-to-claim` and `evidence.skipped-checks`. Owner direction starts a new count: count 2, round 1.
- **Placement:** branch `change/carry-v1-changes`, clean at `816a2b9f5` before the update.
- **Coverage:** `bounded`. **Rigor:** Focused. **Stage 1:** context-integrated.

### Stage 2 dispositions

| Item | Disposition | Protected meaning |
|---|---|---|
| RF1 executors and workers miss the rule | Accepted. D3/D4 premise corrected; one print line in `do-here` (replacing the summary line) and in `execute.worker`, so both receive the whole rule on demand, using `execute.worker`'s existing pattern for `evidence.experiments`. | Changed by the owner: `execute.worker` added to the changed surfaces (option A) |
| RF4 L3 gap | L5 added: delegated worker, a test over the threshold, whole-folder temporary listing. | Changed by the owner: L5 added to decision 4 (option A), 3 sessions, 9 of 10 |
| RF2 `check-ledger` | D5 bar, A2 and the task rules name `check-mapping` only, with the reason. | None |
| RF9 D7 | Restated with the measured per-card growth and the print line's cost. | None |

The print line replaces the line L3 proved. L5 proves the same sentence in a fresh worker; that the executor's own context reads it the same way is inferred, a limit stated for Change Review.

Change Update applied to `proposal.md`, `design.md` and `tasks.md` (group 7: RF6, RF7 and RF8 as implementation corrections; RF1 and L5).

### Stage 1 result (context-integrated) and Stage 2: stable

The corrected D3, D4, D5, D7 and D9, proposal items and group 7 agree with each other; no stale "reaches every session", `check-ledger` bar or four-run budget remains outside the record of what was done. The envelope already covers T's rebuild, its Paseo project and workspace, and the 10-session budget. Stable. Execution of group 7 is approved by the owner's "A" ("then a new executor for the fixes and L5").

## Round 6 (new count after owner direction at Change Review round 2)

### Preflight

- **Entry:** owner direction at Change Review round 2, before acceptance: "Could it be just a quick removal without testing? Prefer to just remove that rule but leave the rest of the test rules ?" Told first that dagster-etl removed its written-reason rule (2026-11-25) and the OSGK did not; offered A (accept as is, improvement later) and B (correct now). Owner direction starts a new count: count 3, round 1.
- **Placement:** branch `change/carry-v1-changes`, clean at `620a84f5f`.
- **Coverage:** `bounded`. **Rigor:** Focused. **Stage 1:** context-integrated.

### Stage 2 disposition

| Item | Disposition | Protected meaning |
|---|---|---|
| Remove the review threshold and its reason from what K1 carries | Accepted as D10, with group 8; the other test rules unchanged. | Changed by the owner: `ace1d384f` carried in part; a planned divergence of v2 from v1 |
| Proof | No-model checks only; live proof for the removal waived by the owner ("without testing"). | Owner waiver, recorded as waived |

Stage 1 (context-integrated): D10 names every place the rule appears in `framework.md` (lines 1109, 1213, 2843, 2845 at `620a84f5f`), and proposal decision 5, the register row and group 8 agree with it. Stable. Execution of group 8 is approved by the owner's direction.

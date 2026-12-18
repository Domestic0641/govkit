# Plan ledger: unified-planner-and-fast-execution

---

entry: 1
kind: approval
record: plan-ledger
plan: unified-planner-and-fast-execution
action: planning
route: plan written
date: 2026-12-18
session: 930ec702-9b63-4df5-bcbf-d2d3ad5cc339
authority: 1
base: 1c60b9765
summary: Retires `localized` file/task-count cutoffs and aligns workspace creation, ultra-light `# Plan`, Plan Review skip, Build Approval satisfaction from Intent, and 
approved: meaning
checked: 2026-12-17T23:27:12.814Z
recorded: 2026-12-18T03:13:02.404Z


## Approved
artifact: plans/unified-planner-and-fast-execution/change.md
intent: sha256:fb9ea45f9d7d16a10217a4c99ddac939834084de393d94f59d2d30c314c42fca
ratings: sha256:3474e190d89046c96921fe1fabc5866adba00954b0ba07af79af9cba9e7b3de1
plan.meaning: sha256:a7f0422bf541d912092c5144dc7d75b25f1dc96cf1ddfc14481be65813fdea8d
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### How it will be built

- Retires `localized` file/task-count cutoffs and aligns workspace creation, ultra-light `# Plan`, Plan Review skip, Build Approval satisfaction from Intent, and Completion auto-merge on one predicate (`risk = low`, `openness = low`, `reach = low`, unprotected) in `govkit/config/gates.yaml` and `govkit/bin/lib/gates-core.mjs`.
- Names all eight gates in plain English (`Intent`, `Research`, `Planning`, `Plan Review`, `Build Approval`, `Execution`, `Verification`, `Completion`) and makes `govkit framework gates` generate a visual flow and plain-English decision table (criteria, logic, decision, consequences) directly from live policy and evaluator descriptors.
- Keeps the initial session as active planner/executor on `change/<name>` in the primary checkout for all-low unprotected changes (with primary-checkout-safe cleanup in `integrate.mjs` and lazy workspace creation on later hand-over), while opening a dedicated worktree/workspace and planner for any `middle`/`high` or protected change.
- Unifies Gate 5 (`Execution`) into one per-task rule across initial tasks and post-review fixes (`>= 3` pending tasks -> `loop`; `verify != command`, protected surface, or `risk = high` -> `worker`; valid warm-context `Where: here` anchor -> `in-context`) and adds deterministic post-hoc `git diff` hunk/line/file escalation in Gate 6 (`Verification`).
- Adds one-command `govkit research <name> "<question>" --where "<paths>"` wrapping existing draft/submit/hand machinery, replaces `inline_max_files: 3` / `planning.read_limit: 3` with a bounded read-volume budget, and updates kit-text cards/rules/templates (within existing `govkit/text-limits.txt` byte limits) and docs.
- Leaves out ripping `# Plan` out of `change.md`/`deliver`/`complete`, grouping post-review findings into a single correction task, removing the owner's `direct` override, and unrelated queued items (`general-hand-over`, `scratch-runs-leave-nothing`, `research-completeness`).

### Simpler alternatives considered

- Keeping `localized` alongside `reach = low` and only renaming gates in display text: rejected because the divergent file-count cutoffs and duplicate `simple` checks across `advance`, `complete`, and `action` are the root cause of inconsistent fast-path behavior.
- Ripping `# Plan` out of `change.md` for all-low changes instead of using an ultra-light `# Plan`: rejected because `# Plan` anchors task proofs, scenario confirmation, and `deliver`/`complete` verification with far lower risk (also excluded by `# Intent`).
- Adding a standalone `govkit research-ask` command instead of extending `govkit research`: rejected because the approved item specifies `govkit research <name> "<question>" --where "<paths>"` and reserving `list`/`show` keeps parsing unambiguous.

### Not included

- Ripping `# Plan` out of `change.md`, `deliver`, or `complete` (ultra-light `# Plan` preserves compatibility with much lower risk).
- Grouping post-review finding corrections into a single correction task instead of reopening multiple original tasks (filed as follow-up `group-post-review-finding-corrections-in-20261217`).
- Removing the owner's explicit `direct` change override.
- External non-plan worker hand-over (`general-hand-over`), scratch-run cleanup (`scratch-runs-leave-nothing`), or research completeness rules (`research-completeness`).
- Raising any byte limit in `govkit/text-limits.txt` (all kit-text edits will stay at or under existing limits).

### Risks and assumptions

- Assumes: `govkit/text-limits.txt` has 0 bytes of headroom on all affected files and rendered cards, so Tasks 12–14 must tighten existing prose to stay at or under every limit (checked: Research #4 measured every limit at 0 headroom)
- Assumes: Research #4 stopped at its inventory budget before a full semantic audit of every test file, so Task 16 explicitly verifies the fast suite and all affected slow test files (checked: noted in Research #4)
- Risk: Checking out `change/<name>` in the primary checkout on `in-session` could collide with dirty files or fail during `integrate.mjs` cleanup → mitigated by clean-tree + default-branch pre-checks before checkout, primary-worktree detection in `cleanup` (switch to default + delete branch instead of `worktree remove`), and dedicated unit + slow tests.
- Risk: Tightening `Where: here` validation and retiring `localized` breaks existing test fixtures across `tests/govkit/` and `tests/govkit-slow/` → mitigated by Tasks 1–11 updating core tests and Task 16 aligning downstream fixtures and verifying `npm test` + affected slow-lane files.
- Risk: Changing `gates.yaml` schema invalidates cached policy digests on in-flight changes → mitigated by trusted-revision loading (`loadGatesConfig`) and explicit migration tests in `gates-core.test.mjs`.

Workers: 0 executor, 4 strong-executor
- task 1: strong-executor — owns core gate policy schema, pure evaluator, hunk parser, and descriptors
- task 4: strong-executor — aligns gate snapshots and approval binding across advance and completion
- task 7: strong-executor — handles git worktree/primary-checkout safety and branch cleanup
- task 16: strong-executor — aligns downstream fixtures across fast and slow suites without weakening assertions
- Exception: task 12 on high.planner (antigravity, gemini-4-neon, medium) — final wording for kit rules within exact zero-headroom byte limits
- Exception: task 13 on high.planner (antigravity, gemini-4-neon, medium) — final wording for kit cards within exact zero-headroom byte limits
- Exception: task 14 on high.planner (antigravity, gemini-4-neon, medium) — final wording for kit record templates within exact zero-headroom byte limits
- Exception: task 15 on high.planner (antigravity, gemini-4-neon, medium) — final wording for policy and user documentation

### The ratings

- Risk: middle: Changes core gates, review/approval sequencing, session ownership, and agent-facing instructions (reversible in git, caught by tests)
- Openness: middle: Design space had several viable options for minimal governed flow, per-task execution criteria, and research budget, now settled
- Reach: high: Touches core gate policy, evaluator, framework output, session ownership, research CLI, and cards used by every change

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 10704 words now, 10636 words planned (−68 words, −0.6%)
- govkit/rules/always.md: 736 words now, 721 words planned (−15 words, −2.0%)
- govkit/rules/research.md: 181 words now, 172 words planned (−9 words, −5.0%)
- govkit/rules/ratings.md: 480 words now, 450 words planned (−30 words, −6.2%)
- govkit/cards/planning.md: 1212 words now, 1209 words planned (−3 words, −0.2%)
- govkit/cards/execute.md: 282 words now, 276 words planned (−6 words, −2.1%)
- govkit/cards/plan-review.md: 372 words now, 368 words planned (−4 words, −1.1%)
- govkit/cards/delivery-review.md: 376 words now, 375 words planned (−1 words, −0.3%)
- govkit/cards/completion.md: 279 words now, 278 words planned (−1 words, −0.4%)
- govkit/records/change.md: 903 words now, 905 words planned (+2 words, +0.2%)
- govkit/records/items.md: 327 words now, 326 words planned (−1 words, −0.3%)
- govkit/records/research.md: 359 words now, 359 words planned (0 words, 0.0%)

Removed to pay for it:
- govkit/rules/always.md: "Gates 0–7 in govkit/config/gates.yaml govern stops: the owner stops only at due Gates 0, 2, 4, or 7; advance work with govkit advance <name>." (24 words)
- govkit/rules/always.md: "One planner owns the change through the end. Intake names the planner to the owner and writes nothing more for the change, keeping it only when the host cannot start a planner." (32 words)
- govkit/rules/research.md: "Before handing on, read only sources named by the request or records, within the limit printed at planning. Read within that limit yourself when it is cheaper to do so; answer a question only the planner can judge in a note that says why." (44 words)
- govkit/rules/ratings.md: "A small, bounded, low-risk edit can be done and checked in one pass, on named lines or files, with mistakes easy to see and undo and no effect on data, money, security or outside people. Keep a task with the planner only if it meets that test and costs less there; explain the choice on its Where line." (58 words)
- govkit/cards/planning.md: "When Gate 1 requires a research worker, hand each question to a fresh worker (govkit hand <name> --unit research); otherwise answer inline." (22 words)
- govkit/cards/planning.md: "Gates 2–5 evaluate mechanically from govkit/config/gates.yaml, auto-skipping none/skip gates and dispatching review or execution when due." (16 words)
- govkit/cards/execute.md: "Run the loop for worker tasks; do a Where: here task here. On re-entry by delivery corrected, the planner makes a fix" (22 words)
- govkit/cards/plan-review.md: "Check the whole plan at Gate 3 before anything is built: capabilities, items, research, meaning and tasks, read together, before or after owner" (23 words)
- govkit/cards/delivery-review.md: "Check what was built at Gate 6 against change.md and the evidence, task by task." (15 words)
- govkit/cards/completion.md: "Complete Gate 7: obtain owner acceptance when owner-accept is due, then" (11 words)
- govkit/records/change.md: "Where: a worker, or here: <reason>." (6 words)
- govkit/records/items.md: "Optional. Owner priority or ordering note for Gate 0." (9 words)
- govkit/records/research.md: "Repository surfaces, project evidence, and any outside sources needed for this question (rule research). Prefer current primary sources." (18 words)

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

---

entry: 2
kind: plan-review
record: plan-ledger
plan: unified-planner-and-fast-execution
action: plan-review
route: findings
date: 2026-12-18
session: 930ec702-9b63-4df5-bcbf-d2d3ad5cc339
authority: none needed
base: a2018d512
summary: Revise before build: primary checkout recovery, approval and review enforcement, research inputs and executable proofs are unresolved
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Checked
Commit a2018d5129786465fd0198b8d74781e1e7c2abfe including the approval ledger entry 1 and its owner-facing text; six packet parts, purposes, item, requirements, plan, standards, records:research.md entries 389–397, completion and review requirements, gate policy, action, hand-core, place-state, git-store, integrate, advance, deliver, complete, planning card, ratings rule, docs and test layout. Static plan review, not test execution.

## Judgment
Do not build yet. The submitted meaning matches the approved snapshot; the proposed corrections below are not approved by that fact. Keeping a real short plan and reusing the dispatch machinery are better than inventing taskless evidence or a second launcher. The rejection of a separate Git worktree confuses it with a host workspace; keeping the same planner while isolating Git would avoid the default-ref and rollback problems, but revisiting the approved primary checkout choice requires the owner. Middle openness fits the few plausible approaches at intake, not because one was chosen. High reach fits the shared evaluator. Risk needs escalation. Strong profiles for approval, policy and checkout safety and tier profiles for final wording are defensible; the fixture sweep is not. The gate and CLI test areas are relevant but do not establish the full lifecycle.

## Findings
- [open] Raise risk to high and reassess safeguards before proceeding: a cleanup error can destroy unrelated primary-checkout data, not just reversible branch edits. · evidence: place-state.mjs:267–270 removePlace runs recursive forced deletion even if Git refuses worktree removal; action.mjs:1888 uses it on open failure. The new in-session place must never reach this helper. Guard the destructive boundary itself and test failed creation/open, forced withdrawal and dirty cleanup with preserved unrelated files. · touches: meaning
- [open] Preserve a trusted default branch across commands and restarts, or reconsider an isolated Git worktree without a second host workspace. · evidence: git-store.mjs:317–330 rejects change/* as primary fallback without remote HEAD; integrate.mjs:24 resolves it again before merging. Task 7 only guards checkout and cleanup. Add the resolver to Parts affected and test an offline repo through approval, restart, merge and withdrawal without relying on origin/HEAD. · touches: meaning
- [open] Specify which facts prove an unprotected Intent before tasks exist and how late protected writes or rating rises force full planning, isolated review and Build Approval before more execution. · evidence: tasks 7–9 call workspaceDecision without a source for planned paths on intake or wanted-item open; action.mjs:1583 uses first look and :1772–74 preserves a raised short plan. A worker-only lazy workspace does not solve the newly due planner and approval gates. Test unknown scope and late escalation, including a protected path with no capability delta. · touches: meaning
- [open] Keep manual confirmation, waivers, text-limit raises and current proof as independent vetoes on auto-merge, not just the shared ratings predicate. · evidence: the Completion scenario promises auto-merge on all-low unprotected passing delivery; capabilities/completion.md:17 retains those exclusions, and action.mjs:1113 suppresses the acceptance stop by simple path. Require negative completion tests even when all ratings are low. · touches: meaning
- [open] Define the short plan's minimum evidence and prove the no-review path end to end without inferred delivery or review. · evidence: tasks 3–4 say brief meaning/task/proof and remove fabricated planReview, but review R1 requires recorded deliver-check results even with no reviewer; research 389 identifies inferred delivery and required scenario/approval inputs. Specify where actual proof, intent fit and reviewed-plan baseline come from; test missing, stale or failed proof and changed Intent through completion. · touches: tasks
- [open] Make one execution decision govern hand admission as well as loop selection, and specify how a fresh finding changes the original task's Where and fingerprint without reusing old evidence. · evidence: hand-core.mjs:115,225 rejects raw here declarations independently and is missing from Parts and Write; deliver.mjs:157–161 recovers repairs from the pinned plan. A reopened here task now forced to a worker can be refused, and an old anchor is not evidence of current warmth. Cover both directions, three pending dropping to two, stale/bare anchors and manual entry; retain the serial worker loop required by execution R7. · touches: tasks
- [open] Connect Verification escalation to actual isolated dispatch and current review evidence, not just reviewerMode. · evidence: advance.mjs:300–311 only reuses a hand or refuses on failure; action.mjs:809 launches on delivered. Tasks 4–5 test decisions, not a new reviewer starting exactly once and blocking merge until its result. Exercise a low-risk oversized or unplanned edit through those routes and restart, distinguishing hard proof failures. · touches: tasks
- [open] Give the read budget one effective source and define how the research plan supplies cumulative lines, unknown scope, broad sweep and external-source flags. · evidence: tasks 1 and 11 independently set 400 in policy and project config; no task feeds the evaluator these facts or reconciles a project override. Test a nondefault limit, multiple targeted reads crossing it, a small unknown-surface search, and agreement of start, evaluator and framework. · touches: meaning
- [open] Correct the research references and resolve reliance on the stopped report. · evidence: cited 390–393 are questions; records:research.md answers are 394, 395, 397, 396 respectively. The approval discloses the inventory stop but not the separate budget stop on 389 used to justify retaining Plan. Cite sufficient answered evidence instead or disclose the limitation per rule research. · touches: tasks
- [open] Rework the kit-text proof to cover actual sentence edits without duplicating commands or shared policy. · evidence: planning card and research rule repeat the same dispatch judgment, ratings repeats mechanical checks, and the proposed planning gate sentence describes command behavior. Task 13 also promises ultra-light and ownership wording absent from its rows. Give each retained judgment one home, evidence and why code or a template cannot hold it, with compensating cuts for growing template rows. · touches: tasks
- [open] Include the installation guide and assign each user instruction one maintained home. · evidence: govkit/docs/install-and-update.md:157–161 teaches three files and read_limit: 5 but is missing from Parts, Documentation and task 15. The other two user guides both propose the same launch instructions; link rather than duplicate and include hand.mjs in the stated proof inputs. · touches: tasks
- [open] Replace the final fixture sweep with bounded, affected-only proofs and use the cheapest capable profile. · evidence: task 16 calls npm test without a root package.json and repeats slow proofs from tasks 5–9; seven steps and seven writes span unrelated workflows. Move verified fixture pins to their owning changes or split by contract; mechanical alignment alone does not justify strong-executor. Add the promised policy migration test to task 1 and avoid cross-module prose pins in tasks 11 and 13. · touches: tasks
- [open] Bound the large worker packets and name the shared snapshot owner; extract mixed seams separately or justify growth. · evidence: action.mjs alone is 198063 bytes, hand.mjs 127964 and plan.mjs 94732 before tests and supporting reads; tasks 8–9 risk the roughly 60k token prompt. Tasks 11–14 exceed four writes and task 13 has seven steps. Narrow inputs or justify cohesive groups, and assign one diff collector to tasks 4–5 rather than separately calculating delivery and completion facts. Code design rules 4 and 6 require an extraction decision. · touches: tasks

---

entry: 3
kind: owner-answer
record: plan-ledger
plan: unified-planner-and-fast-execution
action: level
route: raised
date: 2026-12-18
session: 930ec702-9b63-4df5-bcbf-d2d3ad5cc339
authority: none needed
base: 699207a8f
summary: level: risk high (plan unified-planner-and-fast-execution)


## Rounds answered
- risk high · raised: risk: Touches core gates, session ownership, and worktree/place-state cleanup safeguards (elevated per plan-review finding 2.1; isolated git worktree + removePlace primary-checkout guard prevent data loss)
- ratings: sha256:e421ad42bdaa02ca902dabb03f9bec26d49f67ec09fed3444343edd4076aeace

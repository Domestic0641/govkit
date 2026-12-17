# Plan ledger: mechanical-gates-and-advance

---

entry: 1
kind: approval
record: plan-ledger
plan: mechanical-gates-and-advance
action: planning
route: plan written
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: approve both deicsions. 2 - it also depends if there is a human acceptance observation needed to confirm before merge then it should stop but i assume that most low/low changes are probably machine-confirmable.
base: 7d92e95cf
summary: Retire the four named paths (`in-place`, `simple`, `ask-first`, `review-first`) and replace them with pure stateless mechanical gates (Gates 0–7: Intent, Resear
approved: meaning
checked: 2026-12-17T17:58:02.699Z
recorded: 2026-12-17T17:58:48.091Z


## Approved
artifact: plans/mechanical-gates-and-advance/change.md
intent: sha256:92de096c181840d3739c1367e5347a31ff7a1af36569cfa373493b8e0223210f
plan.meaning: sha256:26d01cc482f8f3dbafa7cf6d987548975c122595097734f035bd6473c7feaa90
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Keep all three rating dimensions (risk, openness, reach) with explicit middle/high anchors and mechanical floors, rather than collapsing any dimension?**

- Recommended: Retain risk, openness, and reach as the three gate-input rating dimensions, add concrete middle/high anchors and agent-instruction/sequencing criteria in govkit/rules/ratings.md, and back them with mechanical floors on protected surfaces (capabilities/, govkit/cards/, govkit/rules/, govkit.yaml) and diff size.
- Other options, not recommended: Collapsing reach into file count or dropping openness in favor of Ask: lines alone — file count misses a 1-file change to a shared CLI router, and Ask: alone misses unstated design choices before # Plan is written.
- Why: Across 72 completed plans (35-plan census + 72-plan diff census), review findings rise sharply with each dimension (risk low/mid/high delivery findings: 50%/88%/100%; reach low/mid/high: 40%/80%/93%; openness low/mid/high plan findings: 35%/100%/100%), and each dimension captures a distinct judgment mechanical signals cannot infer (risk = harm/reversibility, openness = unresolved design choice driving Gate 2, reach = blast radius driving Gate 7). Retrospective confounding (low-rated plans skipped plan review; ratings were updated after findings) means history does not justify dropping a dimension.

**2. Lock Gate 7 auto-merge to **low risk AND low reach** (so middle risk or middle reach still stops for owner acceptance), and set Gate 6 diff thresholds (excluding plans/) to **50 lines / 2 files** for in-context edits and **150 lines / 5 files** for worker/loop deliveries?**

- Recommended: - **Gate 7 auto-merge** requires risk: low AND reach: low, clean Gate 6, passing project check, zero open findings, zero manual owner-confirmed scenarios, zero waivers, and zero kit-text limit raises (printing the diff and proof report); any middle or high risk or reach returns owner-accept. This reconciles the item's What changes / Gate 7 auto-merge wording ("low risk and reach") with the broader Gate 7 — Completion sentence. - **Gate 6 diff thresholds** (measured on non-plans/ diff against merge base): in-context edits qualify for none only when <= 50 changed lines AND <= 2 files, risk: low, non-protected, and clean deliver-check (otherwise isolated); worker/loop deliveries qualify for same-context when <= 150 changed lines AND <= 5 files, risk !== high, non-protected, and clean deliver-check (otherwise isolated). - Keep gate numbering as **Gates 0–7** (8 numbered gates: 0. Intent through 7. Completion) matching every scenario in the item.
- Other options, not recommended: Allowing middle risk/reach to auto-merge (too high a historical defect rate) or using uncalibrated higher diff thresholds (e.g., 400 lines, where half of deliveries already had findings).
- Why: Across all 72 accepted plans, non-plans/ delivery-review finding rates jump monotonically at those exact breakpoints: <=50 lines 13% (1/8), 51–150 lines 25% (2/8), 151–400 lines 50% (8/16), 401+ lines 90% (36/40); by files: <=5 files 20% (3/15), 6–10 files 50% (5/10), 11+ files 83% (39/47). Middle risk had 80% delivery findings and middle reach had 63%, so allowing middle risk or reach to auto-merge would be unsafe.

### How it will be built

- Retire the four named paths (`in-place`, `simple`, `ask-first`, `review-first`) and replace them with pure stateless mechanical gates (Gates 0–7: Intent, Research, Design Stop, Plan Review, Pre-Build Stop, Execution, Delivery Review, Completion) backed by mechanical floors on protected surfaces and diff size, plus a one-way post-Intent ratchet.
- Add `govkit advance <name>` as the single happy-path transition command that validates due `change.md` sections, commits with compact `Govkit-Gate:` trailers, evaluates Gates 0–7, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and prints a 1-line gate trace (keeping `route`/`record submit`/`open` and legacy `plan.md` readers as thin compatibility adapters).
- Replace the 4-way projected `govkit/cards/planning.md` with a compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent kept as a locked-by-default reference), enable Gate 7 `auto-merge` for low-risk, low-reach, proof-only changes with clean Gate 6 and no manual scenarios/waivers/limit raises, and resolve all 11 taken-up follow-ups (including separate review-failure round counting, necessity-before-escalation criteria, task-readiness review signals, `text-limits.mjs --check`, `changesBetween`, and `Not accepted` prefill).
- Leave out warm single-session planner/executor (`unified-planner-and-fast-execution`), changes to queued `automatic-in-place`, periodic triage commands, and the two open `execution-safety` follow-ups not listed in the item.

### Simpler alternatives considered

- Keeping the 4 named paths and only adding mechanical floors on top of `follows()` — rejected because it keeps the 4-way `planning.md` projection, `plan.mjs`/`ask-composer.mjs` duplication, and path-jump bugs intact.
- Dropping `govkit advance` and keeping manual `record submit` + `route` + `hand` — rejected because the item explicitly requires one transition command with auto-skip and `Govkit-Gate:` trailers.

### Not included

- Keeping the initial session as active planner/executor instead of spawning a second planner, or replacing `read_limit` with a read-only budget (covered by `unified-planner-and-fast-execution`).
- Modifying or withdrawing queued item `automatic-in-place` (kept untouched on the queue).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).
- Open `execution-safety` follow-ups `re-run-stale-task-proof-commands-directl-20261217` and `make-loop-write-list-misses-recoverable-20261217` (not listed among this item's 11 taken-up follow-ups).

### Risks and assumptions

- Assumes: Research reports 1, 2, and 3 stopped at their bounded source budgets (explicitly flagged to the owner per `govkit rule research`: report 1 did not inventory every indirect test/caller; report 2's 35-plan retrospective census could not isolate incremental rating predictive power due to review-exposure confounding; report 3 did not prototype or measure target card bytes). Our planner note supplemented report 2 with actual non-`plans/` git diff stats across all 72 accepted plans and verified `reviewReadiness`, `changesBetween`, and `Not accepted` directly (checked: git log/diff + targeted grep; remaining caller/test pins will be read during task slicing).
- Risk: Gate 7 `auto-merge` could merge a risky change if self-ratings are too low → mitigated by requiring BOTH `risk: low` AND `reach: low`, mechanical protected-surface floors forcing isolated review, zero manual scenarios/waivers/limit raises, clean Gate 6, and passing project check on the merge commit.
- Risk: Replacing the 4 planning stage keys in `govkit/text-limits.txt` with `planning/intent` and `planning/expanded` could raise a limit if `Expanded View` combines too much text → mitigated by keeping Intent as a concise reference, rendering only the newly unlocked block on same-session continuation, and measuring exact UTF-8 bytes before acceptance.
- Risk: Retiring named paths could break open legacy `plan.md` branches or existing tests → mitigated by keeping `resolveArtifactAt` legacy readers and updating affected fast/slow tests with a real end-to-end smoke run before delivery review.
- Risk: `Govkit-Gate:` trailers alone do not establish owner consent or prevent history rewrites → mitigated by keeping owner-word approval records on the ledger/branch and deriving the one-way ratchet monotonically from committed trailers plus ledger history.

Workers: 1 executor, 6 strong-executor
- task 1: strong-executor — owns the pure stateless gate decision table, mechanical floors, one-way ratchet, and trailer schema
- task 2: strong-executor — removes duplicated path-selection seams across four core library modules while preserving legacy compatibility
- task 4: strong-executor — owns the advance orchestrator, trailer commits, and Gate 7 merge safety integration
- task 5: strong-executor — coordinates additive-reveal card rendering, byte measurement, and start-planning wiring under code-limits
- task 9: strong-executor — writes cross-gate workflow assertions and regression tests for taken-up follow-ups
- task 10: strong-executor — owns slow-lane test alignment and real non-mocked end-to-end CLI smoke proof
- Exception: task 6 on high.planner (antigravity, gemini-4-neon, medium) — final wording of four core kit cards subject to kit-text byte limits and placement rules
- Exception: task 7 on high.planner (antigravity, gemini-4-neon, medium) — final wording of core kit rules and regenerated AGENTS.md static block
- Exception: task 8 on high.planner (antigravity, gemini-4-neon, medium) — final wording of record templates, preamble, and measured text-limits ratchet

### The ratings

- Risk: middle: Replaces the four named paths and modifies core review, approval, and completion gate checks (including Gate 7 auto-merge locked to low risk and low reach; floor: middle), bounded by protected-surface floors, existing complete.mjs merge/check safety, and branch revertibility.
- Openness: middle: The wanted item specifies Gates 0–7, mechanical floors, one-way ratchet, and govkit advance, while retaining the 3 rating dimensions, Gate 6 diff thresholds (50L/2F in-context; 150L/5F worker/loop), and Gate 7 low-risk+low-reach auto-merge boundary are design choices put to the owner.
- Reach: high: Parts affected spans govkit/bin/lib/ core routing/review/completion/render modules, 11 kit-text files, AGENTS.md, 5 capability specs, and fast/slow test suites across every govkit stage.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 11774 words now, 11720 words planned (−54 words, −0.5%)
- govkit/cards/planning.md: 2024 words now, 2027 words planned (+3 words, +0.1%)
- govkit/cards/plan-review.md: 379 words now, 369 words planned (−10 words, −2.6%)
- govkit/cards/delivery-review.md: 422 words now, 359 words planned (−63 words, −14.9%)
- govkit/cards/completion.md: 297 words now, 309 words planned (+12 words, +4.0%)
- govkit/rules/ratings.md: 525 words now, 508 words planned (−17 words, −3.2%)
- govkit/rules/always.md: 807 words now, 808 words planned (+1 words, +0.1%)
- govkit/rules/findings.md: 208 words now, 212 words planned (+4 words, +1.9%)
- govkit/rules/follow-ups.md: 155 words now, 176 words planned (+21 words, +13.5%)
- govkit/records/change.md: 905 words now, 910 words planned (+5 words, +0.6%)
- govkit/records/items.md: 328 words now, 329 words planned (+1 words, +0.3%)
- govkit/preamble/findings-route.md: 33 words now, 22 words planned (−11 words, −33.3%)

Removed to pay for it:
- govkit/cards/planning.md: "Work out with the owner what is wanted in Phase 1, then plan the chosen item" (16 words)
- govkit/cards/plan-review.md: "8. review level-right · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding." (29 words)
- govkit/cards/delivery-review.md: "5. review stays-within-plan · The owner approved the item of simple work, and was shown no parts and no tasks: the planner wrote those after the yes, and no one reviewed them. Read the result against the item, then against the planner's tasks and Parts affected. Did the result stay within what the item says changes, and clear of what it lists as not included? A result that goes outside the item is a finding, also where a task asked for it." (82 words)
- govkit/cards/completion.md: "4. act merge-on-yes · Take the route accepted with no owner words." (12 words)
- govkit/rules/ratings.md: "Mark in-place at Phase 1 end only with all ratings low: wording or a setting value in one or two safe-listed files, no code or requirement change, and one look or command shows it right." (35 words)
- govkit/rules/always.md: "- **Done in place:** approved wording or setting edit on the safe list, no requirement change. Intake edits only after the kit marks it in place." (26 words)
- govkit/rules/findings.md: "- **Tasks:** amend in planning; stop for the owner if the simple path bars amendment." (15 words)
- govkit/records/change.md: "> Rule ratings; Phase 1 ratings stay (first guess) until made firm from Parts affected." (14 words)
- govkit/records/items.md: "> For simple or in-place work, say briefly why this is enough." (11 words)
- govkit/preamble/findings-route.md: "An open finding stops work at the next non-review step, before any approval or write. Take no route other than findings while a line is open." (26 words)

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
plan: mechanical-gates-and-advance
action: plan-review
route: findings
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: none needed
base: 3b33d9ed1
summary: Revise before building: reconcile governing requirements, substantiate the rating audit, close approval and review gaps, and re-slice into independently green tasks.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Checked
Approved meaning and owner words in plans/mechanical-gates-and-advance/ledger.md at 3b33d9ed12949013c155c70078b54e77517e9cc0; all seven packet parts including purposes, item, requirements, research, plan, tasks and standards; records:research.md (383–386), retry follow-up, current ratings rule, execution/session/model requirements, routing, approval, delivery, sizing and findings code, both limits lists, rendering tests and policy docs. Static review; no tests run.

## Judgment
Findings. Middle openness fits the bounded policy choices; high reach fits shared routing across every stage. Ask before isolated challenge was right; risk needs raising. The shared pure evaluator is preferable to another path layer, but expand then switch callers then remove the old implementation within this change. The owner's low/low and human-observation decision is clear; the item text and enforcement must agree. Final wording warrants the planner slots, not deferred checks or unrestricted implementation decisions.

## Findings
- [corrected] Raise risk to high and require independent delivery review. · evidence: The ratings rule takes the worst of reversibility, detection and stakes. A false skipped approval can silently merge unauthorized work under the project's publication policy; reverting this kit branch cannot undo downstream decisions or publication. The project check verifies code, not consent. The middle floor is not a ceiling. · touches: meaning · why: Raised Risk to high in change.md Ratings & models and Executive summary, requiring independent delivery review.
- [corrected] Reconcile the completion requirement with the owner's low/low decision in the item before exact application. · evidence: Proportion R3 Gate 7 says otherwise auto-merge for middle risk or reach with no exclusions; completion R1 and the approved second decision require acceptance there. The plan explains its choice but completion R3 applies item text, not that explanation. · touches: meaning · why: Updated proportion R3 Gate 7 in item.mechanical-gates-and-advance.md to require owner-accept when risk or reach is middle or high, matching completion R1 and the owner's low/low decision.
- [corrected] Obtain matching requirement deltas for changed review safeguards. · evidence: Only review R1 changes. Review R8 explicitly counts blocked execution and both kinds of review together; task 3 separates them. Review R4 requires fresh review when the planner carried out tasks, unlike Gate 6 none for small in-context tasks. Map surviving path obligations (including owner-approvals R1/R10, execution, sessions and model-selection) to preserved behavior or seek exact amendments. A taken follow-up cannot replace binding text. · touches: meaning · why: Added exact review R4 (Who reviews the delivery) and review R8 (Every unsupervised retry counts) deltas to item.mechanical-gates-and-advance.md while preserving all unchanged scenarios and mapping surviving owner-approvals/execution/sessions/model-selection obligations.
- [corrected] Complete or explicitly revise the promised validation before locking the schema; distinguish policy choices from measured effects. · evidence: Research 385 explicitly finds no estimate of incremental signal; 386 bins size separately, not by ratings, execution mode or two-file boundary. The ask claims exact breakpoints and cites 80%/63% middle rates without denominators versus 15/17 and 12/15 in the census. Compare pre-review ratings within comparable mechanical/exposure groups or report insufficiency and settle proportion R2 with the owner. Include the missing brief outside-practice check due at middle and address the unmeasured accepted-cost calibration rather than treating prompts as validation. · touches: meaning · why: Updated proportion R2 in item.mechanical-gates-and-advance.md and Meaning to distinguish measured census denominators from policy choices, framed task-readiness signals as uncalibrated provisional prompts, and added a research note with the brief outside-practice check on git interpret-trailers CI gates.
- [corrected] Specify when the plan-review floor fires and how a late increase stops progress. · evidence: Tasks 1 and 4 give only delivery thresholds against merge base. A small declared write can grow past 50 lines in execution; a capability delta may first touch capabilities/ at completion. Neither is visible in a pre-build git diff. Define planned inputs including item deltas, actual rechecks and the return to isolated plan review and any due pre-build stop; test both cases and shrinking after escalation. · touches: tasks · why: Added planned writes + declared item capability deltas to Gate 3 pre-build floor and monotonic ratchet re-checks for late diff expansion (including post-escalation shrink) in Tasks 1 and 6.
- [corrected] Separate authorized rating updates from edits to approved intent without exempting other changes. · evidence: Task 2 rewrites Ratings & models inside Intent; section-hash.mjs hashes that whole section, so task 4 would demand fresh approval after a legitimate raise. Define a bound rating-only transition or ledger overlay, prove no re-ask on it, and reject simultaneous scope drift, stale checked hashes, or trailers alone as authority. · touches: tasks · why: Added Task 2 to separate Ratings & models from the # Intent scope hash in section-hash.mjs and enforce bound rating-only updates in level.mjs without trusting trailers alone or allowing scope drift.
- [corrected] Pin actual advancement and approval contracts before dispatching the orchestration work. · evidence: Tasks 1/4 leave research and execution selection, current check and reviewer evidence, and restart after commit before dispatch to worker invention. action.mjs:1053,1079, plan-state.mjs:124–127,191 and deliver.mjs:35 still derive execution, acceptance and baseline from simple; no task writes plan-state or deliver. Assign those seams and test that advance and compatibility routes cannot bypass a hold, review, owner stop or current proof, or double-dispatch on retry. · touches: tasks · why: Assigned plan-state.mjs and deliver.mjs seams to Task 5 and action.mjs seams to Task 8, and pinned research/execution selection, current proof, hold/review non-bypass, and idempotent post-commit dispatch in Task 6.
- [corrected] Require affirmative current proof of each scenario and intent fit even when neither reviewer runs. · evidence: Task 1 lists absence of manual scenarios, not positive proof coverage. Task 6 puts the scope comparison only on a delivery card that Gate 6 none skips. An unchanged Intent hash does not detect out-of-scope Plan tasks. Test missing or stale evidence, unclassified or human-only observations, exclusions, and a changed merge candidate through actual completion, not just the verdict function. · touches: tasks · why: Required affirmative current proof of every scenario plus mechanical intent-fit and merge-candidate HEAD equality in Tasks 1 and 7, tested through actual complete.mjs completion.
- [corrected] Re-slice with direct tests and callers in each green boundary per planning R16 and testing standard “The plan's tests and the executor's.” · evidence: Task 2 removes WAYS while render.mjs:9 imports it until task 5. Task 5 replaces projections before task 6 changes the card; render.test.mjs explicitly pins four old views and neither it nor plan.test.mjs or inputs.test.mjs is writable despite the Tests section. Tasks 9–10 add regressions after fixes in 2–5. Move red/green proofs alongside each change, cover affected slow pins including hand-packets and delivery-gates where applicable, and keep adapters until callers switch. · touches: tasks · why: Re-sliced Tasks 1-11 into green boundaries with direct red/green tests and callers in each task, keeping temporary WAYS alias until Task 10 and moving planning.md + render.mjs + render.test.mjs together in Task 8.
- [corrected] Include both limit lists in Parts and Write, and regenerate static rules after the last preamble change. · evidence: text-size.mjs:120–154 measures starts using meaning/open and writeList writes govkit/start-limits.txt too. Task 8 authorizes only text-limits.txt; --lower cannot add expanded. Task 7 generates AGENTS.md before task 8 changes its embedded findings-route.md. Update both key sets, measure and disclose additions/removals/raises, and check regenerated output in each text-changing boundary. · touches: tasks · why: Included both govkit/text-limits.txt and govkit/start-limits.txt in Parts affected and Task 10, and ordered preamble/findings-route.md update before AGENTS.md regeneration in Task 9.
- [corrected] Replace placeholder kit-text rows with sentence-level placement evidence and remove duplicate or command-owned prose. · evidence: Kit-text R1/R3 require why code or a record cannot hold each sentence; “Required by” plus one summary row does not cover a full planning card rewrite. Completion repeats the command's merge/report behavior, necessity is repeated in two rules, and the planned preamble narrows the all-write findings stop to advance. Preserve the stop on every adapter. · touches: tasks · why: Replaced summary Kit text proof rows with sentence-level placement justifications, removed command-owned merge/report prose from completion.md, de-duplicated necessity into findings.md, and preserved the open-finding stop across all routes in preamble/findings-route.md.
- [corrected] Cover the maintained policy and user guidance in Parts, Documentation and task boundaries. · evidence: Only AGENTS.md is listed; govkit/docs/ratings-policy.md:40–82 still prescribes the four paths, and action-command.md, completion.md and hand-over.md also describe them. Identify the authoritative source and link or correct affected guidance per documentation standard §§3,6. · touches: tasks · why: Added govkit/docs/ratings-policy.md, action-command.md, completion.md, and hand-over.md to Parts affected, Documentation, and Task 11.
- [corrected] Bound the combined workers and justify stronger profiles by the specific judgment left after slicing. · evidence: Task 4 combines dispatch, commit recovery, approval routing and merge safety with no seam extraction or growth rationale for complete.mjs (code design §§4,6). Task 3 bundles four independent fixes; tasks 9–10 bundle unrelated regressions, with five slow files in one proof. “Owns” or “writes” does not explain why mechanical checks need strong-executor. Split by behavior with focused proofs and use executor for specified mechanical cases. · touches: tasks · why: Split bundled tasks into single-behavior Tasks 1-11 with focused proofs, extracted Gate 7 helpers into complete-core.mjs in Task 7, and assigned executor to specified mechanical tasks (Tasks 3, 4, 5, 11).

---

entry: 3
kind: approval
record: plan-ledger
plan: mechanical-gates-and-advance
action: planning
route: plan written
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: yes
base: 49b9f6074
summary: Retire the four named paths (`in-place`, `simple`, `ask-first`, `review-first`) and replace them with pure stateless mechanical gates (Gates 0–7) declared in a 
approved: revised meaning
re-check: fresh reviewer: revision adds declarative govkit/config/gates.yaml schema object and govkit framework CLI inspector beyond the original plan-review findings
checked: 2026-12-17T18:23:44.582Z
recorded: 2026-12-17T18:23:57.153Z


## Approved
artifact: plans/mechanical-gates-and-advance/change.md
intent: sha256:225bde24d7bb11bfd8e52589ef4995bffb50c03baa9233bbd681885c54bf6dc5
plan.meaning: sha256:02f1bb0cf086600d2563f335c2b9444c2b802f24b5cbeabf196d13ce7d2da4e5
plan.exceptions: sha256:be605d99eb584aba2ba9efb87cc8bca12d5d4d4191e76f65c2066a73a1146f04
## Shown to the owner
#### Executive summary

- Retire the four named paths (`in-place`, `simple`, `ask-first`, `review-first`) and replace them with pure stateless mechanical gates (Gates 0–7) declared in a configurable, schema-validated `govkit/config/gates.yaml` object (not hardcoded in JS), backed by mechanical floors on protected surfaces (including `govkit/config/gates.yaml` and declared capability deltas) and diff size, a one-way post-Intent ratchet, and affirmative proof + intent-fit verification even when Gate 6 is `none`.
- Add `govkit advance <name>` as the single happy-path transition command and `govkit framework [gates|cards|rules|records|profiles]` as the human-readable CLI inspector rendering `# Gates` from `govkit/config/gates.yaml` alongside cards, rules, records, and profiles (keeping `route`/`record submit`/`open` and legacy `plan.md` readers as thin compatibility adapters).
- Replace the 4-way projected `govkit/cards/planning.md` with a compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent locked-by-default), update both `govkit/text-limits.txt` and `govkit/start-limits.txt`, update the 4 maintained policy/user docs under `govkit/docs/`, and resolve all 11 taken-up follow-ups with matching owner-approved requirement deltas (`proportion` R2/R3, `review` R4/R8).
- Raise `Risk` to `high` (independent delivery review required) and leave out warm single-session planner/executor (`unified-planner-and-fast-execution`), changes to queued `automatic-in-place`, periodic triage commands, and the two open `execution-safety` follow-ups not listed in the item.
Removed: Retire the four named paths (`in-place`, `simple`, `ask-first`, `review-first`) and replace them with pure stateless mechanical gates (Gates 0–7: Intent, Research, Design Stop, Plan Review, Pre-Build Stop, Execution, Delivery Review, Completion) backed by mechanical floors on protected surfaces and diff size, plus a one-way post-Intent ratchet.
Removed: Add `govkit advance <name>` as the single happy-path transition command that validates due `change.md` sections, commits with compact `Govkit-Gate:` trailers, evaluates Gates 0–7, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and prints a 1-line gate trace (keeping `route`/`record submit`/`open` and legacy `plan.md` readers as thin compatibility adapters).
Removed: Replace the 4-way projected `govkit/cards/planning.md` with a compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent kept as a locked-by-default reference), enable Gate 7 `auto-merge` for low-risk, low-reach, proof-only changes with clean Gate 6 and no manual scenarios/waivers/limit raises, and resolve all 11 taken-up follow-ups (including separate review-failure round counting, necessity-before-escalation criteria, task-readiness review signals, `text-limits.mjs --check`, `changesBetween`, and `Not accepted` prefill).
Removed: Leave out warm single-session planner/executor (`unified-planner-and-fast-execution`), changes to queued `automatic-in-place`, periodic triage commands, and the two open `execution-safety` follow-ups not listed in the item.

#### Actions that need a yes

- none: all edits and checks run on `change/mechanical-gates-and-advance` in this worktree with no deletes outside the branch, no external writes, no pushes, no installs, and no production or Windows changes. (`govkit/text-limits.txt` and `govkit/start-limits.txt` stage-key updates for `planning/intent` and `planning/expanded` will be put to the owner with exact measured UTF-8 byte sizes at acceptance under `kit-text` R2.)
Removed: none: all edits and checks run on `change/mechanical-gates-and-advance` in this worktree with no deletes outside the branch, no external writes, no pushes, no installs, and no production or Windows changes. (`govkit/text-limits.txt` stage-key updates for `planning/intent` and `planning/expanded` will be put to the owner with exact measured UTF-8 byte sizes at acceptance under `kit-text` R2.)

#### Simpler alternatives considered

- Keeping the 4 named paths and only adding mechanical floors on top of `follows()` — rejected because it preserves the 4-way `planning.md` projection, `plan.mjs`/`ask-composer.mjs` duplication, and path-jump bugs.
- Dropping `govkit advance` and keeping manual `record submit` + `route` + `hand` — rejected because the item requires one transition command with auto-skip and `Govkit-Gate:` trailers.
Removed: Keeping the 4 named paths and only adding mechanical floors on top of `follows()` — rejected because it keeps the 4-way `planning.md` projection, `plan.mjs`/`ask-composer.mjs` duplication, and path-jump bugs intact.
Removed: Dropping `govkit advance` and keeping manual `record submit` + `route` + `hand` — rejected because the item explicitly requires one transition command with auto-skip and `Govkit-Gate:` trailers.

#### Risks and assumptions

- Assumes: Research reports `#381`, `#383`, `#385` stopped at bounded source budgets (explicitly disclosed per `govkit rule research`); supplemented by planner notes `#386` (72-plan actual non-`plans/` git diff census + code seam verification) and the new planner note (brief outside-practice check on `git interpret-trailers` CI gates + `capabilities/review.md` R4/R8 and `govkit/docs/` audit); accepted-delivery cost curves for task readiness remain unmeasured so `>5` steps / `>4` files / `~60k` tokens are provisional review prompts only (checked: git log/diff census, web search, capability and docs grep).
- Risk: A Gate 7 `auto-merge` or skipped-approval defect could silently merge and publish unauthorized work → mitigated by raising `Risk` to `high` (mandatory independent delivery review), locking `auto-merge` to `risk: low` AND `reach: low`, requiring affirmative current proof of every scenario + mechanical intent-fit + merge-candidate HEAD equality + passing project check, and never treating trailers alone as authority.
- Risk: Late diff expansion or declared capability deltas could bypass Gate 3 → mitigated by evaluating planned writes + declared item capability deltas at Gate 3 and enforcing monotonic one-way ratchet re-checks during execution/delivery.
- Risk: Updating `govkit/text-limits.txt` and `govkit/start-limits.txt` stage keys could introduce hidden growth → mitigated by measuring both files with `text-limits.mjs --check`, targeting strictly lower bytes on `planning.md`, and disclosing exact UTF-8 measurements at acceptance.
Removed: Assumes: Research reports 1, 2, and 3 stopped at their bounded source budgets (explicitly flagged to the owner per `govkit rule research`: report 1 did not inventory every indirect test/caller; report 2's 35-plan retrospective census could not isolate incremental rating predictive power due to review-exposure confounding; report 3 did not prototype or measure target card bytes). Our planner note supplemented report 2 with actual non-`plans/` git diff stats across all 72 accepted plans and verified `reviewReadiness`, `changesBetween`, and `Not accepted` directly (checked: git log/diff + targeted grep; remaining caller/test pins will be read during task slicing).
Removed: Risk: Gate 7 `auto-merge` could merge a risky change if self-ratings are too low → mitigated by requiring BOTH `risk: low` AND `reach: low`, mechanical protected-surface floors forcing isolated review, zero manual scenarios/waivers/limit raises, clean Gate 6, and passing project check on the merge commit.
Removed: Risk: Replacing the 4 planning stage keys in `govkit/text-limits.txt` with `planning/intent` and `planning/expanded` could raise a limit if `Expanded View` combines too much text → mitigated by keeping Intent as a concise reference, rendering only the newly unlocked block on same-session continuation, and measuring exact UTF-8 bytes before acceptance.
Removed: Risk: Retiring named paths could break open legacy `plan.md` branches or existing tests → mitigated by keeping `resolveArtifactAt` legacy readers and updating affected fast/slow tests with a real end-to-end smoke run before delivery review.
Removed: Risk: `Govkit-Gate:` trailers alone do not establish owner consent or prevent history rewrites → mitigated by keeping owner-word approval records on the ledger/branch and deriving the one-way ratchet monotonically from committed trailers plus ledger history.

#### How each scenario is shown

| mechanical-gates-and-advance | A rating follows the facts | One-way ratchet on new facts | Post-Gate-0 escalation raises rigor/ratings without invalidating `# Intent` scope hash, records why, and runs newly required gates before continuing (even if diff later shrinks) | proof |
| mechanical-gates-and-advance | A rating follows the facts | Rating dimensions validated by project evidence | Completed `plans/` audit (35-plan ledger census + 72-plan diff census) distinguishes measured patterns from policy choices and owner confirms retained dimensions and floors | owner |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 0 — Intent | New or scope-hash-changed `# Intent` stops at Gate 0 with 1-line gate projection; unchanged scope hash passes | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 3 — Plan Review | Low risk + low openness + localized + no protected surface or declared capability delta returns `none`; otherwise dispatches `isolated` plan review | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 6 — Delivery Review | Always runs `deliver-check` first; returns `isolated`, `same-context`, or `none` per risk, flags, protected floor, diff thresholds, and affirmative proof + intent fit | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 7 — Completion | Returns `owner-accept` when risk or reach is middle or high, manual scenarios exist, or waivers/limit raises exist; otherwise `auto-merge` with affirmative proof | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Mechanical floors cannot be bypassed | Touching `capabilities/` (including declared capability deltas), `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`, or exceeding diff thresholds forces `isolated` at Gates 3 and 6 regardless of low self-ratings | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Declarative gate config and human inspection | Gate rules, floors, thresholds, and required sections live in schema-validated `govkit/config/gates.yaml` (not hardcoded in JS), and `govkit framework` (full or slice: gates, cards, rules, records, profiles) prints them readably | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | A plan of simple work outside its item | Retired named-path scenario replaced by Gate 0 hash invalidation and intent-fit check | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Single transition command | `govkit advance <name>` validates, commits, evaluates Gates 0–7, auto-skips, dispatches idempotently, and prints a 1-line gate trace | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Revising Intent after Gate 0 | Editing `# Intent` scope after Gate 0 invalidates Gate 0 on next `govkit advance` and triggers targeted re-approval | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Findings stop work | Open findings surface resolution on `govkit advance` and all compatibility adapters before approval or build gates pass | proof |
| mechanical-gates-and-advance | The owner accepts what they can observe | Proof-only change at Gate 7 auto-merge | Gate 6 verifies affirmative current proof for every scenario and intent fit before Gate 7 auto-merges and prints diff + proof report | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Gate 6 returns none | Small (`<=50`L, `<=2`F), low-risk, non-protected in-context edit records `deliver-check` + affirmative proof + intent fit before Gate 7 without starting a separate reviewer | proof |
| mechanical-gates-and-advance | The delivery passes only after mechanical checks and review against the plan | Who reviews the delivery | Gate 6 runs `deliver-check` first and selects `isolated`, `same-context`, or `none` per risk, flags, protected floor, diff thresholds, and affirmative proof + intent fit | proof |
| mechanical-gates-and-advance | After two rounds of findings the owner is asked | Every unsupervised retry counts | Plan-review, delivery-review, and execution recovery rounds are each counted separately from the owner's last answer at a stop (`STOP_AT = 2` per cycle) | proof |
Removed: | mechanical-gates-and-advance | A rating follows the facts | One-way ratchet on new facts | Post-Gate-0 escalation raises rigor/ratings, records why, and runs newly required gates before continuing | proof |
Removed: | mechanical-gates-and-advance | A rating follows the facts | Rating dimensions validated by project evidence | Completed `plans/` audit (35-plan ledger census + 72-plan diff census) is recorded in research and reflected in the gate-input schema | owner |
Removed: | mechanical-gates-and-advance | The ratings decide which steps are done | Gate 0 — Intent | New or hash-changed `# Intent` stops at Gate 0 with 1-line gate projection; unchanged hash passes | proof |
Removed: | mechanical-gates-and-advance | The ratings decide which steps are done | Gate 3 — Plan Review | Low risk + low openness + localized + no protected surface returns `none`; otherwise dispatches `isolated` plan review | proof |
Removed: | mechanical-gates-and-advance | The ratings decide which steps are done | Gate 6 — Delivery Review | Always runs `deliver-check` first; returns `isolated`, `same-context`, or `none` per risk, flags, protected floor, and diff thresholds | proof |
Removed: | mechanical-gates-and-advance | The ratings decide which steps are done | Gate 7 — Completion | Returns `auto-merge` only for low risk + low reach + clean Gate 6 + no manual scenarios/waivers/limit raises; otherwise `owner-accept` | proof |
Removed: | mechanical-gates-and-advance | The ratings decide which steps are done | Mechanical floors cannot be bypassed | Touching `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`, or exceeding diff thresholds forces `isolated` at Gates 3 and 6 regardless of low self-ratings | proof |
Removed: | mechanical-gates-and-advance | The ratings decide which steps are done | A plan of simple work outside its item | Retired named-path scenario replaced by Gate 0 hash invalidation | proof |
Removed: | mechanical-gates-and-advance | Planning runs in two code-rendered phases | Single transition command | `govkit advance <name>` validates, commits, evaluates Gates 0–7, auto-skips, dispatches, and prints a 1-line gate trace | proof |
Removed: | mechanical-gates-and-advance | Planning runs in two code-rendered phases | Revising Intent after Gate 0 | Editing `# Intent` after Gate 0 invalidates Gate 0 on next `govkit advance` and triggers targeted re-approval | proof |
Removed: | mechanical-gates-and-advance | Planning runs in two code-rendered phases | Findings stop work | Open findings surface resolution on `govkit advance` before approval or build gates pass | proof |
Removed: | mechanical-gates-and-advance | The owner accepts what they can observe | Proof-only change at Gate 7 auto-merge | Gate 6 verifies every scenario by proof before Gate 7 auto-merges and prints diff + proof report | proof |
Removed: | mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Gate 6 returns none | Small, low-risk, clean in-context edit records `deliver-check` + proof without starting a separate reviewer | proof |

### Decisions for you

A yes to the plan takes the recommended choice of each; say which you want otherwise.

**1. Approve the four item-text amendments in mechanical-gates-and-advance: (1) reconcile proportion R3 Gate 7 to require owner-accept when risk or reach is middle or high (matching completion R1 and your low/low decision); (2) amend review R4 (Who reviews the delivery) so Gate 6 none is permitted only for small (<=50 lines and <=2 files), low-risk, non-protected in-context edits with clean deliver-check and affirmative proof of every scenario and intent fit; (3) amend review R8 (Every unsupervised retry counts) so plan-review, delivery-review, and execution recovery rounds are counted separately (STOP_AT = 2 per cycle); and (4) update proportion R2 (Rating dimensions validated by project evidence) to state honestly that retaining risk, openness, and reach with mechanical floors is a policy judgment informed by the 72-plan census because retrospective review exposure confounds statistical separation?**

- Recommended: Apply all four exact item-text amendments so completion R3 applies consistent, owner-approved requirement text to capabilities/ without contradicting review R4/R8 or overclaiming statistical validation.
- Other options, not recommended: Leaving item text inconsistent with completion R1 / review R4 & R8 (would violate only the owner changes requirements and break completion R3 exact application), or claiming retrospective counts statistically prove incremental rating power.
- Why: Plan review caught that proportion R3 Gate 7 still said high (not middle or high), review R4 required fresh review whenever the planner carried out tasks, review R8 counted execution blocks and both review kinds together, and research #385 showed retrospective confounding prevents proving incremental rating signal statistically (35-plan census: risk low/mid/high delivery findings 5/10, 15/17, 8/8; reach low/mid/high 2/5, 12/15, 14/15; openness low/mid/high plan findings 6/17, 17/17, 1/1; 72-plan non-plans/ diff census: <=50L 1/8, 51–150L 2/8, 151–400L 8/16, 401+L 36/40; <=5F 3/15, 6–10F 5/10, 11+F 39/47). Task-readiness signals (>5 steps, >4 files, ~60k tokens) are explicitly framed as uncalibrated provisional review prompts, not validated cutoffs.

### Decisions for you

- Removed: Retain all three rating dimensions with explicit anchors and mechanical floors
- Removed: Lock Gate 7 auto-merge to low risk AND low reach, and set Gate 6 diff thresholds

### What this does to the size of kit text

- All kit text: 11774 words now, 11769 words planned (−5 words, 0.0%)
- govkit/cards/planning.md: 2024 words now, 2040 words planned (+16 words, +0.8%)
- govkit/cards/plan-review.md: 379 words now, 378 words planned (−1 words, −0.3%)
- govkit/cards/delivery-review.md: 422 words now, 360 words planned (−62 words, −14.7%)
- govkit/cards/completion.md: 297 words now, 304 words planned (+7 words, +2.4%)
- govkit/rules/ratings.md: 525 words now, 519 words planned (−6 words, −1.1%)
- govkit/rules/always.md: 807 words now, 807 words planned (0 words, 0.0%)
- govkit/rules/findings.md: 208 words now, 235 words planned (+27 words, +13.0%)
- govkit/rules/follow-ups.md: 155 words now, 170 words planned (+15 words, +9.7%)
- govkit/records/change.md: 905 words now, 910 words planned (+5 words, +0.6%)
- govkit/records/items.md: 328 words now, 329 words planned (+1 words, +0.3%)
- govkit/preamble/findings-route.md: 33 words now, 26 words planned (−7 words, −21.2%)

Removed to pay for it:
- govkit/cards/planning.md: "Work out with the owner what is wanted in Phase 1, then plan the chosen item" (16 words)
- govkit/cards/plan-review.md: "8. review level-right · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding." (29 words)
- govkit/cards/delivery-review.md: "5. review stays-within-plan · The owner approved the item of simple work, and was shown no parts and no tasks: the planner wrote those after the yes, and no one reviewed them. Read the result against the item, then against the planner's tasks and Parts affected. Did the result stay within what the item says changes, and clear of what it lists as not included? A result that goes outside the item is a finding, also where a task asked for it." (82 words)
- govkit/cards/completion.md: "4. act merge-on-yes · Take the route accepted with no owner words." (12 words)
- govkit/rules/ratings.md: "Mark in-place at Phase 1 end only with all ratings low: wording or a setting value in one or two safe-listed files, no code or requirement change, and one look or command shows it right." (35 words)
- govkit/rules/always.md: "- **Done in place:** approved wording or setting edit on the safe list, no requirement change. Intake edits only after the kit marks it in place." (26 words)
- govkit/rules/findings.md: "- **Tasks:** amend in planning; stop for the owner if the simple path bars amendment." (15 words)
- govkit/records/change.md: "> Rule ratings; Phase 1 ratings stay (first guess) until made firm from Parts affected." (14 words)
- govkit/records/items.md: "> For simple or in-place work, say briefly why this is enough." (11 words)
- govkit/preamble/findings-route.md: "An open finding stops work at the next non-review step, before any approval or write. Take no route other than findings while a line is open." (26 words)

Workers: 5 executor, 4 strong-executor
- task 1: strong-executor — defines the declarative gates.yaml schema, fail-closed validator, pre-build/delivery floor invariants, affirmative proof contract, and monotonic ratchet
- task 2: strong-executor — owns cryptographic section-hash boundary and tamper-resistant rating-vs-intent authority separation
- task 6: strong-executor — owns orchestration state transitions, crash/retry idempotence, and cross-gate authority/hold enforcement
- task 7: strong-executor — owns merge-gate safety, affirmative proof enforcement, and `complete-core.mjs` boundary extraction
- Exception: task 8 on high.planner (antigravity, gemini-4-neon, medium) — authors final additive-reveal planning.md wording under kit-text byte limits alongside its renderer and direct tests
- Exception: task 9 on high.planner (antigravity, gemini-4-neon, medium) — authors final wording of core cards, rules, preamble, and regenerated AGENTS.md under kit-text placement rules
- Exception: task 10 on high.planner (antigravity, gemini-4-neon, medium) — finalizes template wording and measured byte ratchets across both limit files

Unchanged protected sections: Items, Not included, Execution exceptions.
## What changed
Raised Risk to high (independent delivery review required), added revised item deltas (proportion R2/R3 and review R4/R8), added declarative govkit/config/gates.yaml schema object and govkit framework [gates|cards|rules|records|profiles] CLI inspector, distinguished measured census denominators from policy choices, added outside-practice git-trailer note, updated Parts affected / What changes where / Kit text proof (including both limit lists and maintained docs), and re-sliced Tasks 1–12 into green boundaries.

---

entry: 4
kind: plan-review
record: plan-ledger
plan: mechanical-gates-and-advance
action: plan-review
route: findings
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: none needed
base: 6bf49ccb6
summary: Revise before build: bind trusted gate inputs and approval evidence, migrate remaining decision owners, and keep task boundaries green.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: yes

## Checked
All nine packet parts, including purposes, item deltas, requirements, research, revised plan and standards; plans/mechanical-gates-and-advance/ledger.md at 6bf49ccb672967831ca8a224e2e3761ad715bb41 (prior findings and actual revised approval, entry 3); records:research.md note 387; execution, sessions and model-selection requirements; approval, delivery, routing, framework, sizing and loop code and focused test pins cited below. Static review, no test run.

## Judgment
Findings. High risk is right because a missed approval can silently publish work; middle openness fits the bounded design choices; high reach fits shared decisions across all stages. Approval before fresh challenge and independent delivery review are appropriate. The revised approval covers the inspector, declarative policy, low/low completion and separate rounds. The censuses support caution, not independent predictive power or an optimal two-file cutoff; the owner saw that limitation. Prefer one trusted policy interpreter over another layer on the four paths. The remaining gaps concern carrying out the approved safeguards, not widening the outcome.

## Findings
- [corrected] Pin the governing configuration and its loader across every entry point. · evidence: Tasks 1, 3, 6 and 12 specify a pure evaluator and a display reader but no trusted source for the policy passed to callers, including pure follows(plan). A schema-valid branch edit could remove its own protected prefix or raise thresholds. Use the trusted governing kit/default revision, bind its digest to decisions and reused evidence, and test a weaker branch policy, invalid active config, and trusted policy change through advance and adapters. Show which policy the inspector renders. Review R4 requires trusted settings. · touches: tasks · why: Added trusted governing-revision loader gates-config.mjs in Task 1 binding gates.yaml SHA-256 digest across every caller and reused evidence, tested weaker branch policy and invalid active config in Tasks 1 and 10, and displayed rendered policy revision in Task 14.
- [corrected] Specify one executable decision table and one owner for each verdict, including how proof and scope are established. · evidence: Tasks 1 and 7 both implement eligibility, proof coverage and intent fit (code design §§1,6). Tasks 1/6 leave localized, planned size, research and execution selection, mixed authorship and the middle-risk in-context fallback to worker choice. Neither unchanged free-text Intent nor matching Write paths proves that a task in an allowed file respects Not included. Define attributable current scenario-to-proof and scope evidence, fail closed when not established, test an excluded change inside an allowed file and an item with no requirement scenarios, and keep completion as a consumer of the same verdict. Split the behaviour-preserving extraction before changing completion (§§4,6). · touches: tasks · why: Made gates-core.mjs the sole verdict/proof/scope owner in Task 1 with exact localized/research/execution/mixed-authorship/middle-in-context rules and attributable scenario-to-proof + scope-exclusion evidence, split behaviour-preserving complete-core.mjs extraction into Task 8, and kept complete.mjs as a verdict consumer in Task 9.
- [corrected] Bind rating and model changes through the approval consumers, not just the level command. · evidence: Task 2 excludes the entire Ratings & models block; action-core.mjs:324–339 flattens only the old digests, section-hash.mjs:56–60 compares only those, and the existing entry 3 records the old whole-Intent digest. Assign checked-key, persisted approval and legacy verification changes alongside the split. Prove refusal of direct rating/model edits after check and after approval through advance and route, while allowing an attributable raise without re-asking and preserving existing approvals. · touches: tasks · why: Extended Task 2 to bind split intent + ratings digests across section-hash.mjs, action-core.mjs:324-339, plan-state.mjs, and level.mjs while preserving legacy whole-Intent approval entries and refusing direct manual rating/model edits.
- [corrected] Complete Parts affected and the cutover for reviewer choice, draft selection and hand-off. · evidence: deliver.mjs:682 still delegates to deliver-core.mjs:318–329, which exempts in-place work, forces fresh review for own tasks and applies a different line limit. Task 5 only changes the baseline. place-state.mjs:241–246 selects a simple task template, hand.mjs:199–202,1333 uses old path decisions, and record-cmd.mjs:551–554 reconstructs a simple path. Assign or explicitly isolate these legacy consumers and prove next, start, hand, record and advance agree for protected low ratings and clean small in-context work. Include the applicable hold, planner ownership and pre-approval commit cases from owner-approvals R10, sessions and execution R5. · touches: tasks · why: Assigned deliver-core.mjs:318-329, deliver.mjs:35, place-state.mjs:241-246, hand.mjs:199-202,1333, and record-cmd.mjs:551-554 to Tasks 5 and 7, testing agreement across next/start/hand/record/advance plus hold, planner ownership, and pre-approval commit cases.
- [corrected] Make each card and template change pass the size and framework checks immediately. · evidence: Task 4 activates --check; loop.mjs:121–122 runs it on touched text. Tasks 8 and 9 cannot write either list until task 10. tests/govkit/text-limits.test.mjs:18–35,78 pins four old card keys and three starts but is read-only at cutover. framework.test.mjs:22–26 pins 21 steps and old routes, is run by task 9 and is not writable until task 12. Move measurement, both lists and affected tests into each boundary that changes them, including the renderer switch (planning R16). · touches: tasks · why: Moved text-size.mjs, both text-limits.txt and start-limits.txt, text-limits.test.mjs, and framework.test.mjs directly into Tasks 11, 12, and 13 so every card/rule/template boundary passes --check and framework tests immediately.
- [corrected] Make retry counting and the transition cutover independently testable before switching callers. · evidence: Task 5 changes roundsSince but action.mjs:988–996,1063 still uses a single count and task 8 only assigns rendering/start changes there. Test interleaved cycles, a third retry in each, duplicate attempts and applicable-only reset through the actual route. Task 6 promises a real completion flow before task 7 wires completion and before task 8 changes action.mjs. Stage the new interface behind adapters, then exercise the full switch with its callers; include restart after dispatch as well as before it. · touches: tasks · why: Wired per-cycle round counting through action.mjs:988-996,1063 in Task 6 with route-level tests for interleaved cycles, 3rd retry, duplicates, and applicable-only reset; ordered complete.mjs wiring (Task 9) before advance.mjs full completion smoke test (Task 10) with both pre- and post-dispatch restart recovery.
- [corrected] Complete sentence-level placement proof and remove command-owned duplication. · evidence: The two planning additions do not cover the full card rewrite and there is no row for the changed Where guidance in task 10. The ratings row repeats the enforced floor and ratchet, the template repeats the ratchet, and findings repeats the mechanical counter. Keep judgment and necessary directions only, document why each changed sentence cannot live in code or a record, and account for actual cuts before relying on the estimate (kit-text R1/R3). · touches: tasks · why: Updated Kit text proof to remove command-owned floor/ratchet/counter duplication, added the Where template row, and justified why each changed sentence cannot live in code or a record.
- [corrected] Bound unrelated changes and use the required wording profile. · evidence: Task 4 bundles rejection handling with two independent size fixes; task 5 combines counters, approval baselines and readiness; task 6 combines policy selection, commit recovery and dispatch. Split independent behaviours with focused proofs and reserve stronger workers for specified authority or recovery judgments. Task 11 assigns final policy and user wording to executor contrary to AGENTS.md; use a justified difficulty-tier slot and inspect the four guides against actual commands, not framework.test.mjs alone. · touches: tasks · why: Split text-limits/changesBetween (Task 4), Not accepted (Task 5), round counting (Task 6), reviewer/hand-off cutover (Task 7), complete-core extraction (Task 8), Gate 7 wiring (Task 9), and advance (Task 10); assigned medium.planner to Task 15 docs verified against actual CLI output.
- [corrected] Correct the planned test order and test public behaviour rather than implementation delegation. · evidence: Task 3.1 tests that follows delegates, not the observable agreement of the ask and decision. Tasks 7.1–7.3 and 8.1–8.7 put fixes before their regressions. Move the failing assertions first within the same boundary, specify what only the real git lifecycle smoke needs and mechanically check cleanup (testing standard “One behaviour, small by default”, “The plan's tests and the executor's”, “Cleanup”). · touches: tasks · why: Placed red-first tests before production edits in every task, tested observable public agreement in Task 3, stated why the real-git smoke test requires a temp repo, and added mechanical cleanup proof in Task 10.
- [note] Correct the research locators: 380–382 are questions, reports 383, 384 and 385 answer 380, 382 and 381 respectively. The outside-practice note is filed as 387, not a draft; it names no external source to verify the CI claims. Treat trailer authority as project policy.

---

entry: 5
kind: plan-review
record: plan-ledger
plan: mechanical-gates-and-advance
action: plan-review
route: findings
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: none needed
base: 5d4dbd12b
summary: Research corrections preserve meaning; policy inputs, approval and routing cutover, and green test boundaries still need work.
reviewer: independent · openai-codex/gpt-6.3-astra
level: challenge
meaning-unchanged: wording: Settled plan-review findings 4.1-4.9 and note 4.10 in Parts affected, Kit text proof, Research relied on, and Tasks 1-15 with zero change to protected Meaning sections.

## Checked
HEAD 5d4dbd12b against 6bf49ccb6 and review entry 4; approval entry 3 at 6bf49ccb6; records item mechanical-gates-and-advance and research 380–387; changed plan sections and their dependencies in govkit/bin/lib, planning card, change template, kit-text R1/R3, code-boundaries and framework tests, code-design, testing and documentation standards.

## Judgment
Findings. The research references and distinction between policy and external evidence change no approved decision. The protected Research relied on text did change, not literally zero edits. Ratings and route stand: high risk of unauthorized publication, middle openness given the specified gates and resolved owner choices, high reach across stages; independent review required. Alternatives: unchanged since entry 4. The completion extraction, separate retry tests, inspector revision label and guide profile address those concerns. The remaining issues are local plan corrections, not grounds for separate work.

## Findings
- [corrected] Pass trusted policy into pure callers at an assigned I/O boundary and test policy changes. · evidence: Task 3.2 routes plan.mjs through gates-config.mjs, but code-boundaries.test.mjs:11,23–36 forbids that import even transitively for plan.mjs and ask-composer.mjs. Neither Task 3 nor 10 assigns the outer callers to supply a versioned snapshot to followsOf and the ask. Specify that seam, and prove a valid trusted policy change invalidates prior checked/reused results on advance and adapters; weaker branch and invalid-config cases alone do not show this. · touches: tasks · why: Removed gates-config.mjs import from pure plan.mjs/ask-composer.mjs in Task 3 so outer I/O callers (Tasks 7, 10) pass trusted gatesConfig snapshots, and added tests in Tasks 1, 7, and 10 proving a valid trusted policy change invalidates prior checked/reused results.
- [corrected] Settle the missing decision and evidence contracts before handing off policy implementation. · evidence: Task 1.1 names execution outputs but not how task/file counts, verification and complexity select them; mixed authorship gets a size bound but no reviewer disposition when below it. Tasks 1 and 9 name affirmative proof and exclusion checks but no producer or binding from a scenario and approved scope to current independent results and actual edits. Specify those inputs, attribution, stale/unknown refusal and fallback when no scenarios exist; test the bindings, waiver and limit-raise vetoes. A passing task command and matching path cannot establish that an excluded edit inside that file is absent. · touches: tasks · why: Pinned exact Gate 1/5 selection rules, mixed-authorship isolated disposition, attributable scenario-to-proof + scope-exclusion evidence binding, fallback project+task proof for zero-scenario items, and waiver/limit-raise vetoes in Task 1.
- [corrected] Stage the approval and transition switch with its actual consumers. · evidence: Task 2.4 retires simpleOnBranch while deliver.mjs:28,35 and action.mjs:39,1629 still import/use it; Task 2.1 requires advance before Task 10 creates it. Task 7 promises next/start agreement before Task 11 changes action.mjs, and Task 10 drops the former nextDecision/routeDue adapter work while action.mjs:957–962,1053,1079,1364 still decides by named path. Keep compatibility exports until last use, assign the adapter switch explicitly with writable callers, and put public cross-command tests including manual rating/model tampering at the first boundary with both commands wired. · touches: tasks · why: Kept simpleOnBranch until Task 11 removes its last caller, moved advance rating-tampering and cross-command agreement tests into Task 10 once both commands are wired, and assigned action-core.mjs + action.mjs:957-962,1053,1079,1364 to Task 10.
- [corrected] Align the new Where values with dispatch or keep the existing record grammar. · evidence: Task 13 teaches in-context and loop, but action-core.mjs:211–216, hand-core.mjs:115,225 and loop.mjs:72–76,129 identify only here as planner work. An in-context task can be handed to a worker. Assign normalization and legacy handling across those consumers, include missing Parts affected and Write paths, and prove planner-only tasks cannot be dispatched by hand or loop. · touches: tasks · why: Preserved existing Where a worker or here reason record grammar in Task 13 so action-core.mjs, hand-core.mjs, and loop.mjs never dispatch planner-only tasks to a worker.
- [corrected] Finish the green renderer boundary and put planned tests before the corresponding edits. · evidence: framework.test.mjs:22–26 pins the 21-step planning card, named conditions and done-in-place route. Task 11 replaces that card but only Task 12 can edit and run that test. Move its planning assertions into Task 11 before the switch; move 11.10–11.11 and affected 12.12 and 13.6 assertions ahead of the changes they prove, per testing standard. Keep the two limit lists with their edits. · touches: tasks · why: Added tests/govkit/framework.test.mjs to Task 11 ahead of planning.md rewrite and moved red-first test updates ahead of production edits in Tasks 11, 12, and 13.
- [corrected] Complete the sentence and size accounting for the rewrite. · evidence: The planning proof still subtracts only the opening fragment and adds two directions for a whole-card replacement including planning.md:95,115,130–178. Task 11 measurement cannot establish the planned cuts. The Where proof covers change.md:146 but not the actual placeholder at :155. Identify retained text, account for actual replacements and cuts, and justify each changed instruction against code or record placement before relying on the estimate (kit-text R1/R3). · touches: tasks · why: Preserved Where grammar (eliminating the change.md:155 mismatch) and required Task 11 worker evidence to account for all retained vs removed planning.md sentences under strict below-12576 byte measurement in text-limits.txt and start-limits.txt.
- [note] Risks and assumptions still calls research question 381 a report and describes the outside note as a CI check. Use reports 383–385 and the policy qualification already made in Research relied on.

---

entry: 6
kind: owner-answer
record: plan-ledger
plan: mechanical-gates-and-advance
action: planning
route: corrected
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: yes take corrected.
base: b17b366d3
summary: the owner answered 2 rounds of findings

> Any section may be answered "not applicable: <why>".

## Rounds answered
- entry 4
- entry 5

---

entry: 7
kind: owner-answer
record: plan-ledger
plan: mechanical-gates-and-advance
action: execute
route: single-hand exception
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: Yes
base: 96aafd14e
summary: single-hand execution exception for tasks-20261217195813 (task 11: antigravity · gemini-4-neon · medium)

> Any section may be answered "not applicable: <why>".

## Rounds answered
- none: single-hand execution exception
- hand: tasks-20261217195813
- unit: tasks
- task: 11
- provider: antigravity
- model: gemini-4-neon
- effort: medium
- owner: Yes

---

entry: 8
kind: owner-answer
record: plan-ledger
plan: mechanical-gates-and-advance
action: execute
route: single-hand exception
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: Yes
base: 3ec340239
summary: single-hand execution exception for tasks-20261217200817 (task 12: antigravity · gemini-4-neon · medium)

> Any section may be answered "not applicable: <why>".

## Rounds answered
- none: single-hand execution exception
- hand: tasks-20261217200817
- unit: tasks
- task: 12
- provider: antigravity
- model: gemini-4-neon
- effort: medium
- owner: Yes

---

entry: 9
kind: owner-answer
record: plan-ledger
plan: mechanical-gates-and-advance
action: execute
route: single-hand exception
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: Yes
base: f2873aff0
summary: single-hand execution exception for tasks-20261217201253 (task 13: antigravity · gemini-4-neon · medium)

> Any section may be answered "not applicable: <why>".

## Rounds answered
- none: single-hand execution exception
- hand: tasks-20261217201253
- unit: tasks
- task: 13
- provider: antigravity
- model: gemini-4-neon
- effort: medium
- owner: Yes

---

entry: 10
kind: owner-answer
record: plan-ledger
plan: mechanical-gates-and-advance
action: execute
route: single-hand exception
date: 2026-12-17
session: 903bbf9a-b599-4173-a11b-7296a1211999
authority: Yes
base: 4c94f7e59
summary: single-hand execution exception for tasks-20261217201955 (task 15: antigravity · gemini-4-neon · low)

> Any section may be answered "not applicable: <why>".

## Rounds answered
- none: single-hand execution exception
- hand: tasks-20261217201955
- unit: tasks
- task: 15
- provider: antigravity
- model: gemini-4-neon
- effort: low
- owner: Yes

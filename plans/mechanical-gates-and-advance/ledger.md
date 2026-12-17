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

# Intent
Items: mechanical-gates-and-advance

## Purpose
- proportion, planning, completion, owner-approvals, review, kit-text: Four named paths (`in-place`, `simple`, `ask-first`, `review-first`), a 12.7 KB 4-way projected `planning.md`, and manual `record submit` + `route` transitions create path-jump bugs and heavy prompt ceremony. Pure mechanical gate functions with mechanical floors and one `govkit advance` command remove the branching while preserving verification rigor.

## Ratings & models
Risk: middle: Replaces the four named paths and modifies core review, approval, and completion gate checks (including Gate 7 auto-merge locked to low risk and low reach; floor: middle), bounded by protected-surface floors, existing complete.mjs merge/check safety, and branch revertibility.
Openness: middle: The wanted item specifies Gates 0–7, mechanical floors, one-way ratchet, and govkit advance, while retaining the 3 rating dimensions, Gate 6 diff thresholds (50L/2F in-context; 150L/5F worker/loop), and Gate 7 low-risk+low-reach auto-merge boundary are design choices put to the owner.
Reach: high: Parts affected spans govkit/bin/lib/ core routing/review/completion/render modules, 11 kit-text files, AGENTS.md, 5 capability specs, and fast/slow test suites across every govkit stage.
Models: planner=high.planner, plan-reviewer=high.reviewer, delivery-reviewer=high.planner, worker=executor, live-check=deepseek/deepseek-flash

## What changes
- Before locking the final gate-input schema, planning audits completed `plans/` ledgers and review findings to verify whether the three rating dimensions (`risk`, `openness`, `reach`) and their decision rules are still empirically predictive alongside mechanical observed signals, simplifying the rating dimensions if evidence warrants.
- Seven stateless mechanical gates (0. Intent, 1. Research, 2. Design Stop, 3. Plan Review, 4. Pre-Build Stop, 5. Execution, 6. Delivery Review, 7. Completion) evaluated from `change.md` section hashes and observed repository state replace the four named paths (`in-place`, `simple`, `ask-first`, `review-first`).
- Mechanical floors force isolated review whenever a change touches `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`, or exceeds diff thresholds regardless of self-ratings; a one-way ratchet lets an agent escalate rigor post-Intent but never relax a gate without owner words.
- One transition command (`govkit advance <name>`) validates, commits, evaluates gates, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and records compact `Govkit-Gate:` commit trailers instead of new prose templates; `record submit` is optional on the happy path.
- One compact additive-reveal planning card replaces the 4-way projected `planning.md` (Intent View before Gate 0 approval, unlocking Expanded View after Gate 0 while keeping Intent as a locked-by-default reference).
- Gate 7 auto-merges low-risk, localized, proof-only changes that have no manual owner scenarios, waivers, or kit-text limit raises (printing the diff and proof report), while keeping owner acceptance for all other changes.

## Definition of Done
- Planning includes an evidence-based audit of completed `plans/` ledgers and review findings validating the rating dimensions and gate decision rules before locking the gate schema.
- Running `govkit advance <name>` prints a 1-line gate trace, auto-skips unneeded gates, stops only at due owner gates (0, 2, 4, or 7), and writes `Govkit-Gate:` commit trailers.
- Touching `capabilities/`, `govkit/cards/`, `govkit/rules/`, or `govkit.yaml` always triggers isolated review at Gates 3 and 6 even with low self-ratings.
- A low-risk, localized, proof-only change with no manual scenarios or waivers auto-merges at Gate 7 and prints its diff and proof report.

## Not included
- Keeping the initial session as active planner/executor instead of spawning a second planner, or replacing `read_limit` with a read-only budget (covered by `unified-planner-and-fast-execution`).
- Modifying or withdrawing queued item `automatic-in-place` (kept untouched on the queue).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).

## Depends on
- single-change-artifact: stateless gates and `govkit advance` evaluate independent `# Intent`, `# Plan`, and `# Delivery` section hashes in `change.md`.

## Capability deltas
- proportion: change A rating follows the facts (R2) (8 scenarios)
- proportion: change The ratings decide which steps are done (R3) (9 scenarios)
- proportion: change Every path leaves the same trace (R4) (4 scenarios)
- planning: change Planning runs in two code-rendered phases (R15) (6 scenarios)
- completion: change A change reaches the default branch only on the owner's yes (R1) (4 scenarios)
- completion: change The owner accepts what they can observe (R2) (6 scenarios)
- owner-approvals: change The owner is stopped only to approve what is wanted, to approve the plan and to accept the change (R8) (6 scenarios)
- review: change Everything written is checked at least once, and the ledger attests to it (R1) (7 scenarios)
- kit-text: No requirement changes: replacing `planning.md` with the compact additive-reveal card lowers existing limits under R2, R3, and R5.

## Actions that need a yes
- none: none known at intent

## Follow-ups taken up
- stale-texts-after-levels-the-where-here-20261207
- add-a-check-mode-to-govkit-bin-text-limi-20261215
- add-a-failing-check-flag-to-govkit-bin-t-20261217
- fix-changesbetween-in-govkit-bin-lib-tex-20261214
- start-independent-delivery-review-only-w-20261214
- count-review-failure-rounds-separately-f-20261217
- require-necessity-before-escalating-a-fi-20261217
- calibrate-task-readiness-on-accepted-del-20261217
- the-route-not-accepted-wrote-none-under-20261209
- the-rating-criteria-do-not-see-that-work-20261208
- the-ratings-rule-gives-no-anchor-for-mid-20261207

# Plan

## Executive summary
- Retire the four named paths (`in-place`, `simple`, `ask-first`, `review-first`) and replace them with pure stateless mechanical gates (Gates 0–7: Intent, Research, Design Stop, Plan Review, Pre-Build Stop, Execution, Delivery Review, Completion) backed by mechanical floors on protected surfaces and diff size, plus a one-way post-Intent ratchet.
- Add `govkit advance <name>` as the single happy-path transition command that validates due `change.md` sections, commits with compact `Govkit-Gate:` trailers, evaluates Gates 0–7, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, and prints a 1-line gate trace (keeping `route`/`record submit`/`open` and legacy `plan.md` readers as thin compatibility adapters).
- Replace the 4-way projected `govkit/cards/planning.md` with a compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent kept as a locked-by-default reference), enable Gate 7 `auto-merge` for low-risk, low-reach, proof-only changes with clean Gate 6 and no manual scenarios/waivers/limit raises, and resolve all 11 taken-up follow-ups (including separate review-failure round counting, necessity-before-escalation criteria, task-readiness review signals, `text-limits.mjs --check`, `changesBetween`, and `Not accepted` prefill).
- Leave out warm single-session planner/executor (`unified-planner-and-fast-execution`), changes to queued `automatic-in-place`, periodic triage commands, and the two open `execution-safety` follow-ups not listed in the item.

## Decisions

### Retain all three rating dimensions with explicit anchors and mechanical floors
- **Ask:** Keep all three rating dimensions (`risk`, `openness`, `reach`) with explicit middle/high anchors and mechanical floors, rather than collapsing any dimension?
- **Choice:** Retain `risk`, `openness`, and `reach` as the three gate-input rating dimensions, add concrete middle/high anchors and agent-instruction/sequencing criteria in `govkit/rules/ratings.md`, and back them with mechanical floors on protected surfaces (`capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`) and diff size.
- **Why:** Across 72 completed plans (35-plan census + 72-plan diff census), review findings rise sharply with each dimension (`risk` low/mid/high delivery findings: 50%/88%/100%; `reach` low/mid/high: 40%/80%/93%; `openness` low/mid/high plan findings: 35%/100%/100%), and each dimension captures a distinct judgment mechanical signals cannot infer (`risk` = harm/reversibility, `openness` = unresolved design choice driving Gate 2, `reach` = blast radius driving Gate 7). Retrospective confounding (low-rated plans skipped plan review; ratings were updated after findings) means history does not justify dropping a dimension.
- **Rejected:** Collapsing `reach` into file count or dropping `openness` in favor of `Ask:` lines alone — file count misses a 1-file change to a shared CLI router, and `Ask:` alone misses unstated design choices before `# Plan` is written.

### Lock Gate 7 auto-merge to low risk AND low reach, and set Gate 6 diff thresholds
- **Ask:** Lock Gate 7 `auto-merge` to **low risk AND low reach** (so `middle` risk or `middle` reach still stops for owner acceptance), and set Gate 6 diff thresholds (excluding `plans/`) to **50 lines / 2 files** for in-context edits and **150 lines / 5 files** for worker/loop deliveries?
- **Choice:**
  - **Gate 7 `auto-merge`** requires `risk: low` AND `reach: low`, clean Gate 6, passing project check, zero open findings, zero manual `owner`-confirmed scenarios, zero waivers, and zero kit-text limit raises (printing the diff and proof report); any `middle` or `high` risk or reach returns `owner-accept`. This reconciles the item's `What changes` / `Gate 7 auto-merge` wording ("low risk and reach") with the broader `Gate 7 — Completion` sentence.
  - **Gate 6 diff thresholds** (measured on non-`plans/` diff against merge base): in-context edits qualify for `none` only when `<= 50` changed lines AND `<= 2` files, `risk: low`, non-protected, and clean `deliver-check` (otherwise `isolated`); worker/loop deliveries qualify for `same-context` when `<= 150` changed lines AND `<= 5` files, `risk !== high`, non-protected, and clean `deliver-check` (otherwise `isolated`).
  - Keep gate numbering as **Gates 0–7** (8 numbered gates: 0. Intent through 7. Completion) matching every scenario in the item.
- **Why:** Across all 72 accepted plans, non-`plans/` delivery-review finding rates jump monotonically at those exact breakpoints: `<=50` lines 13% (1/8), `51–150` lines 25% (2/8), `151–400` lines 50% (8/16), `401+` lines 90% (36/40); by files: `<=5` files 20% (3/15), `6–10` files 50% (5/10), `11+` files 83% (39/47). Middle risk had 80% delivery findings and middle reach had 63%, so allowing middle risk or reach to auto-merge would be unsafe.
- **Rejected:** Allowing `middle` risk/reach to auto-merge (too high a historical defect rate) or using uncalibrated higher diff thresholds (e.g., 400 lines, where half of deliveries already had findings).

### Single pure gate evaluator (`gates-core.mjs`), `govkit advance`, trailers, and compatibility
- **Choice:** Put all gate rules, mechanical floors, and one-way ratchet evaluation in one pure, zero-I/O module (`new: govkit/bin/lib/gates-core.mjs`), removing duplicated path logic (`follows` in `plan.mjs` and `followsBasic` in `ask-composer.mjs`). Add `govkit advance <name>` (`new: govkit/bin/lib/advance.mjs`) as the thin I/O orchestrator that validates due `change.md` sections, commits with `git interpret-trailers`-compatible `Govkit-Gate:` trailers, evaluates Gates 0–7 top-to-bottom, auto-skips `none`/`skip` gates, dispatches reviewers or `loop.mjs`, reuses `complete.mjs` merge/check/approval safety for Gate 7, and prints a 1-line gate trace. Keep `route`, `record submit`, `open`, and `resolveArtifactAt` legacy `plan.md` readers as thin adapters so open branches remain readable.
- **Why:** Follows `govkit standard code-design` (one boundary owner, pure decisions, thin I/O shell), eliminates the `plan.mjs`/`ask-composer.mjs` drift found in research, and keeps merge/approval safety in `complete.mjs` rather than reimplementing it.
- **Rejected:** Bolting gate checks onto `action.mjs` and `plan.mjs` while keeping the 4 named paths alive — that would create the exact half-migrated state machine the item forbids.

### Additive-reveal `planning.md` card and `text-limits.txt` stage-key transition
- **Choice:** Replace the 4-way `Phase:`/`When:` projection in `govkit/cards/planning.md` and `govkit/bin/lib/render.mjs` with two additive-reveal views: `Intent View` before Gate 0 approval, and `Expanded View` after Gate 0 approval (keeping Intent visible as a locked-by-default reference; printing only the newly unlocked block when the same session continues, or the combined card once for a fresh session). Update `govkit/text-limits.txt` stage keys from the 4 legacy planning views (`planning/intent`, `meaning`, `open`, `simple`) to `planning/intent` and `planning/expanded`, targeting strictly lower byte counts and presenting exact measured UTF-8 sizes at acceptance under `kit-text` R2.
- **Why:** Directly implements `planning` R15 and shrinks `planning.md` (currently 12,576 B with 0 headroom) without duplicating Intent text across projections.
- **Rejected:** Keeping legacy stage-key names (`meaning`, `open`, `simple`) as aliases for the new views — reusing obsolete keys obscures semantic changes and violates `kit-text` R2 transparency.

### Separate review-failure round counting, necessity-before-escalation, task readiness, and follow-up scope
- **Choice:**
  - Separate plan-review and delivery-review failure round counters in `finding-core.mjs` (`roundsSince`) from execution replans/profile stops so the first delivery review is always round 1 (`count-review-failure-rounds-separately-f-20261217`), while retaining `STOP_AT = 2` and execution recovery guards.
  - Add explicit necessity-before-escalation criteria to `govkit/rules/findings.md` and `follow-ups.md` (distinguish observed failure, unavoidable safety stop, and prediction; require trying local fix, re-slice, in-scope replan, or deferral before proposing separate work; preserve genuine preventive safety stops) (`require-necessity-before-escalating-a-fi-20261217`).
  - Add provisional task-readiness review signals (`>5` steps, `>4` edited files, or `~60k` estimated input tokens as review prompts, not hard caps) in planning/review (`calibrate-task-readiness-on-accepted-del-20261217`).
  - Resolve the remaining taken-up follow-ups: add `--check` to `govkit/bin/text-limits.mjs` (`add-a-check-mode-to-govkit-bin-text-limi-20261215`, `add-a-failing-check-flag-to-govkit-bin-t-20261217`), fix `changesBetween` in `text-size-core.mjs` (`fix-changesbetween-in-govkit-bin-lib-tex-20261214`), stop `record-cmd.mjs` from overwriting `## Not accepted` with `none` on rejection (`the-route-not-accepted-wrote-none-under-20261209`), clean up stale texts (`stale-texts-after-levels-the-where-here-20261207`), and add regression proof for `deliver.mjs:reviewReadiness` (`start-independent-delivery-review-only-w-20261214`).
  - Keep the two open `execution-safety` follow-ups (`re-run-stale-task-proof-commands-directl-20261217`, `make-loop-write-list-misses-recoverable-20261217`) out of scope because they are not among the 11 taken-up follow-ups.
- **Why:** Covers every owner-approved follow-up in the item without silent scope creep.
- **Rejected:** Folding in the two `execution-safety` follow-ups without owner direction, or making task-readiness thresholds hard caps (the follow-up explicitly specifies provisional review signals, not fixed caps).

## Simpler alternatives considered
- Keeping the 4 named paths and only adding mechanical floors on top of `follows()` — rejected because it keeps the 4-way `planning.md` projection, `plan.mjs`/`ask-composer.mjs` duplication, and path-jump bugs intact.
- Dropping `govkit advance` and keeping manual `record submit` + `route` + `hand` — rejected because the item explicitly requires one transition command with auto-skip and `Govkit-Gate:` trailers.

## Risks and assumptions
- Assumes: Research reports 1, 2, and 3 stopped at their bounded source budgets (explicitly flagged to the owner per `govkit rule research`: report 1 did not inventory every indirect test/caller; report 2's 35-plan retrospective census could not isolate incremental rating predictive power due to review-exposure confounding; report 3 did not prototype or measure target card bytes). Our planner note supplemented report 2 with actual non-`plans/` git diff stats across all 72 accepted plans and verified `reviewReadiness`, `changesBetween`, and `Not accepted` directly (checked: git log/diff + targeted grep; remaining caller/test pins will be read during task slicing).
- Risk: Gate 7 `auto-merge` could merge a risky change if self-ratings are too low → mitigated by requiring BOTH `risk: low` AND `reach: low`, mechanical protected-surface floors forcing isolated review, zero manual scenarios/waivers/limit raises, clean Gate 6, and passing project check on the merge commit.
- Risk: Replacing the 4 planning stage keys in `govkit/text-limits.txt` with `planning/intent` and `planning/expanded` could raise a limit if `Expanded View` combines too much text → mitigated by keeping Intent as a concise reference, rendering only the newly unlocked block on same-session continuation, and measuring exact UTF-8 bytes before acceptance.
- Risk: Retiring named paths could break open legacy `plan.md` branches or existing tests → mitigated by keeping `resolveArtifactAt` legacy readers and updating affected fast/slow tests with a real end-to-end smoke run before delivery review.
- Risk: `Govkit-Gate:` trailers alone do not establish owner consent or prevent history rewrites → mitigated by keeping owner-word approval records on the ledger/branch and deriving the one-way ratchet monotonically from committed trailers plus ledger history.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| mechanical-gates-and-advance | A rating follows the facts | Rating before Gate 0 | `# Intent` requires `risk`, `openness`, and `reach` with reasons before Gate 0 approval; queued items need not be rated yet | proof |
| mechanical-gates-and-advance | A rating follows the facts | The ask at Gate 0 | Gate 0 ask displays ratings with reasons and a 1-line projected gate trace | proof |
| mechanical-gates-and-advance | A rating follows the facts | Firm ratings from parts affected | `# Plan` firms reach from Parts affected and risk from chosen approach; Gate 2/4 stops show firm ratings | proof |
| mechanical-gates-and-advance | A rating follows the facts | One-way ratchet on new facts | Post-Gate-0 escalation raises rigor/ratings, records why, and runs newly required gates before continuing | proof |
| mechanical-gates-and-advance | A rating follows the facts | A rating that looks too high | Agent may note a rating looks too high, but gate rigor stays unchanged without owner words | proof |
| mechanical-gates-and-advance | A rating follows the facts | Cost alone | Cost alone never relaxes a rating or gate | proof |
| mechanical-gates-and-advance | A rating follows the facts | Rating dimensions validated by project evidence | Completed `plans/` audit (35-plan ledger census + 72-plan diff census) is recorded in research and reflected in the gate-input schema | owner |
| mechanical-gates-and-advance | A rating follows the facts | The owner overrides a rating or gate | Owner override updates the rating/gate immediately with owner words recorded and does not re-approve already-approved sections | proof |
| mechanical-gates-and-advance | A rating follows the facts | Rating at the end of Phase 1 | Retired scenario replaced by `Rating before Gate 0` | proof |
| mechanical-gates-and-advance | A rating follows the facts | The ask about what is wanted | Retired scenario replaced by `The ask at Gate 0` | proof |
| mechanical-gates-and-advance | A rating follows the facts | At the ask | Retired scenario replaced by `Firm ratings from parts affected` | proof |
| mechanical-gates-and-advance | A rating follows the facts | Simple work after the yes | Retired scenario replaced by `One-way ratchet on new facts` | proof |
| mechanical-gates-and-advance | A rating follows the facts | A new fact | Retired scenario replaced by `One-way ratchet on new facts` | proof |
| mechanical-gates-and-advance | A rating follows the facts | The owner names the simple path | Retired scenario replaced by `The owner overrides a rating or gate` | proof |
| mechanical-gates-and-advance | A rating follows the facts | The owner sets a rating | Retired scenario replaced by `The owner overrides a rating or gate` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 0 — Intent | New or hash-changed `# Intent` stops at Gate 0 with 1-line gate projection; unchanged hash passes | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 1 — Research | Gate 1 runs inline for bounded checks or dispatches research worker for broad audits/outside sources | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 2 — Design Stop | `Ask:` tradeoffs, unapproved always-ask actions, or middle/high openness stop at Gate 2; otherwise Gate 2 skips | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 3 — Plan Review | Low risk + low openness + localized + no protected surface returns `none`; otherwise dispatches `isolated` plan review | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 4 — Pre-Build Stop | Stops when Gate 2 was skipped and Gate 3 ran `isolated`, or Gate 3 altered meaning/scope; otherwise auto-proceeds | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 5 — Execution | Blocks build before pre-build gate passes and routes to in-context, worker, or `loop.mjs` by task/file/verification/complexity | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 6 — Delivery Review | Always runs `deliver-check` first; returns `isolated`, `same-context`, or `none` per risk, flags, protected floor, and diff thresholds | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 7 — Completion | Returns `auto-merge` only for low risk + low reach + clean Gate 6 + no manual scenarios/waivers/limit raises; otherwise `owner-accept` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Mechanical floors cannot be bypassed | Touching `capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`, or exceeding diff thresholds forces `isolated` at Gates 3 and 6 regardless of low self-ratings | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Simple work | Retired named-path scenario replaced by Gates 0–7 | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Simple work small enough to do in place | Retired named-path scenario replaced by Gates 0–7 | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Work in place turns out larger | Retired named-path scenario replaced by `One-way ratchet on new facts` and Gate 6 thresholds | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | The kit checks what was done in place | Retired named-path scenario replaced by Gate 6 `deliver-check` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | A plan of simple work outside its item | Retired named-path scenario replaced by Gate 0 hash invalidation | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Other work | Retired named-path scenario replaced by Gates 0–7 | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | A plan with a design choice | Retired named-path scenario replaced by `Gate 2 — Design Stop` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | A plan with no design choice | Retired named-path scenario replaced by `Gate 4 — Pre-Build Stop` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | An item on every path | Retired named-path scenario replaced by `Gate 0 — Intent` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Nothing is built before a yes | Retired named-path scenario replaced by `Gate 5 — Execution` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Research beyond the repository | Retired named-path scenario replaced by `Gate 1 — Research` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | A rating changes the path | Retired named-path scenario replaced by `One-way ratchet on new facts` | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | Compact gate trailers | `govkit advance` writes parseable `Govkit-Gate:` commit trailers instead of per-gate prose templates | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | A gate that is skipped | `none`/`skip` gates are auto-skipped with no empty record section written | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | What a record must hold | `govkit advance` validates only sections due for the current gate and `change.md` state | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | A worker dispatched by a gate | Workers/reviewers dispatched by gates start through the kit, carry role names, and record cost | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | The record of simple work | Retired named-path scenario replaced by `Compact gate trailers` | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | The record of work done in place | Retired named-path scenario replaced by `Compact gate trailers` | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | A step that is not due | Retired named-path scenario replaced by `A gate that is skipped` | proof |
| mechanical-gates-and-advance | Every path leaves the same trace | A worker on the simple path | Retired named-path scenario replaced by `A worker dispatched by a gate` | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Intent View before Gate 0 approval | `start planning` before Gate 0 prints only Intent instructions and `govkit advance` | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Approving a sequence of items | Approving a sequence records lightweight wanted items + dependencies and creates `change.md` for the starting item | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Expanded View after Gate 0 approval | Post-Gate-0 planning unlocks Plan/execution-prep instructions with Intent as locked-by-default reference (delta block in same session, full once in fresh session) | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Single transition command | `govkit advance <name>` validates, commits, evaluates Gates 0–7, auto-skips, dispatches, and prints a 1-line gate trace | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Revising Intent after Gate 0 | Editing `# Intent` after Gate 0 invalidates Gate 0 on next `govkit advance` and triggers targeted re-approval | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Findings stop work | Open findings surface resolution on `govkit advance` before approval or build gates pass | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Phase 1 runs on every path | Retired scenario replaced by `Intent View before Gate 0 approval` | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Phase 2 is shaped by the path | Retired scenario replaced by `Expanded View after Gate 0 approval` | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Revising an item during Phase 2 | Retired scenario replaced by `Revising Intent after Gate 0` | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Findings step only on re-entry | Retired scenario replaced by `Findings stop work` | proof |
| mechanical-gates-and-advance | A change reaches the default branch only on the owner's yes | The owner accepts | Gate 7 `owner-accept` merges only after owner yes and passing project check on merged code | proof |
| mechanical-gates-and-advance | A change reaches the default branch only on the owner's yes | Gate 7 auto-merge | Eligible low-risk, low-reach, proof-only change merges on Gate 0 approval, applies approved requirement deltas, and prints diff + proof report + cost | proof |
| mechanical-gates-and-advance | A change reaches the default branch only on the owner's yes | Auto-merge blocked by finding | Open finding blocks Gate 7 auto-merge and stops to ask the owner | proof |
| mechanical-gates-and-advance | A change reaches the default branch only on the owner's yes | Simple work is finished | Retired named-path scenario replaced by `Gate 7 auto-merge` | proof |
| mechanical-gates-and-advance | A change reaches the default branch only on the owner's yes | Simple work with a finding left | Retired named-path scenario replaced by `Auto-merge blocked by finding` | proof |
| mechanical-gates-and-advance | The owner accepts what they can observe | The owner is asked to accept | Gate 7 `owner-accept` ask lists delivered work, proof-shown scenarios, and owner-observed scenarios with how to check | proof |
| mechanical-gates-and-advance | The owner accepts what they can observe | Ticked tasks | Ticked tasks still stop for Gate 7 `owner-accept` when required | proof |
| mechanical-gates-and-advance | The owner accepts what they can observe | Proof-only change at Gate 7 auto-merge | Gate 6 verifies every scenario by proof before Gate 7 auto-merges and prints diff + proof report | proof |
| mechanical-gates-and-advance | The owner accepts what they can observe | Simple work that changes a requirement | Retired named-path scenario replaced by `Gate 7 auto-merge` | proof |
| mechanical-gates-and-advance | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Auto-merged low-risk change | Owner is asked once at Gate 0 and shown diff + proof report after Gate 7 auto-merge | proof |
| mechanical-gates-and-advance | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Change with design or pre-build stop and acceptance | Owner stops only at due gates (at most 3 on happy path since Gates 2 and 4 are mutually exclusive) | proof |
| mechanical-gates-and-advance | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | What is wanted is worked out in conversation | Planning may converse before Gate 0 and approves once at Gate 0 | proof |
| mechanical-gates-and-advance | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Several things to ask in one action | Multiple owner questions at one gate are grouped into one stop with recommendations | proof |
| mechanical-gates-and-advance | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | Simple work | Retired named-path scenario replaced by `Auto-merged low-risk change` | proof |
| mechanical-gates-and-advance | The owner is stopped only to approve what is wanted, to approve the plan and to accept the change | A change with nothing unusual | Retired named-path scenario replaced by `Change with design or pre-build stop and acceptance` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Gate 3 plan review | Gate 3 `isolated` dispatches isolated plan reviewer and records review before execution | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Gate 6 delivery review | `deliver-check` runs first, then required `same-context` or `isolated` review before Gate 7 | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Gate 3 returns none | Gate 3 `none` skips plan review; Gate 6 checks delivery against `change.md` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Gate 6 returns none | Small, low-risk, clean in-context edit records `deliver-check` + proof without starting a separate reviewer | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | A plan is written | Retired scenario replaced by `Gate 3 plan review` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | A delivery is made | Retired scenario replaced by `Gate 6 delivery review` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Tasks on the simple path | Retired scenario replaced by `Gate 3 returns none` / `Gate 6 delivery review` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Work done in place | Retired scenario replaced by `Gate 6 returns none` | proof |


## Execution exceptions
- none

## Actions that need a yes
- none: all edits and checks run on `change/mechanical-gates-and-advance` in this worktree with no deletes outside the branch, no external writes, no pushes, no installs, and no production or Windows changes. (`govkit/text-limits.txt` stage-key updates for `planning/intent` and `planning/expanded` will be put to the owner with exact measured UTF-8 byte sizes at acceptance under `kit-text` R2.)

## Not included
- Keeping the initial session as active planner/executor instead of spawning a second planner, or replacing `read_limit` with a read-only budget (covered by `unified-planner-and-fast-execution`).
- Modifying or withdrawing queued item `automatic-in-place` (kept untouched on the queue).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).
- Open `execution-safety` follow-ups `re-run-stale-task-proof-commands-directl-20261217` and `make-loop-write-list-misses-recoverable-20261217` (not listed among this item's 11 taken-up follow-ups).

## Parts affected
- `new: govkit/bin/lib/gates-core.mjs`: single pure boundary owner for Gates 0–7 evaluation, mechanical floors, one-way ratchet, gate trace formatting, and Gate 7 auto-merge eligibility · used by: `advance.mjs`, `action-core.mjs`, `ask-composer.mjs`, `complete.mjs`, `render.mjs`, `level.mjs`.
- `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs`: thin I/O orchestrator and CLI wiring for `govkit advance <name>` (validate due sections, commit with `Govkit-Gate:` trailers, auto-skip, dispatch reviewers/`loop.mjs`, invoke Gate 7 completion) · used by: all agents and CLI users.
- `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/place-state.mjs`: retire `WAYS`/4-path branching and `followsBasic` duplication, delegate to `gates-core.mjs`, enforce one-way ratchet on `level`, keep `route`/`open`/`record submit` and legacy `plan.md` adapters · used by: `govkit` CLI across all stages.
- `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/hand.mjs`: wire Gate 7 `auto-merge` and `owner-accept` through existing merge/check/approval safety, stop overwriting `## Not accepted` with `none` on rejection, verify `reviewReadiness` terminal-check guard · used by: delivery review and completion.
- `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/ledger-state.mjs`: separate plan-review and delivery-review failure round counting from execution replans/profile stops while keeping `STOP_AT = 2` · used by: `action.mjs`, `advance.mjs`, `loop.mjs`.
- `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/text-size-core.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/render.mjs`: add `--check` exit mode to `text-limits.mjs`, fix `changesBetween` coverage, replace 4-way `planning.md` projection with additive-reveal `Intent View` + `Expanded View`, update `govkit/text-limits.txt` · used by: card rendering, `loop.mjs`, `complete.mjs`, `text-limits` checks.
- `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/records/change.md`, `govkit/records/items.md`, `govkit/preamble/findings-route.md`, `AGENTS.md`: additive-reveal planning card, gate-based rules, middle/high rating anchors, necessity-before-escalation criteria, task-readiness review signals, stale-text cleanup, and regenerated managed static block · used by: every agent session.
- `capabilities/proportion.md`, `capabilities/planning.md`, `capabilities/completion.md`, `capabilities/owner-approvals.md`, `capabilities/review.md`: requirement deltas applied at completion per item spec · used by: project specification.
- `tests/govkit/` and `tests/govkit-slow/`: new unit tests for `gates-core.mjs`, `advance.mjs`, round counting, `text-limits --check`, `Not accepted`, and `reviewReadiness`; update path-pinned fast and slow tests; run a real non-mocked end-to-end smoke check · used by: project check suite.
- Evidence read: research reports 1, 2, and 3 (each bounded at source budget), planner research note (72-plan actual non-`plans/` diff census + code seam verification), `records:items/mechanical-gates-and-advance.md`, `records:research.md` (#312, #341, #343, #354, #355, #369), and all 11 taken-up follow-up records.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Stateless gates | `new: govkit/bin/lib/gates-core.mjs` | Pure evaluator for Gates 0–7 (`intent`, `research`, `design-stop`, `plan-review`, `pre-build-stop`, `execution`, `delivery-review`, `completion`), protected-surface floors (`capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`), Gate 6 diff thresholds (50L/2F in-context; 150L/5F worker/loop), one-way ratchet, Gate 7 `auto-merge` (low risk + low reach + clean Gate 6 + no manual/waiver/limit-raise) |
| Transition CLI | `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs` | `govkit advance <name>`: validate due `change.md` sections, commit with `Govkit-Gate:` trailers, auto-skip `none`/`skip`, dispatch reviewers/`loop.mjs`, print 1-line gate trace |
| Additive-reveal card | `govkit/cards/planning.md`, `govkit/bin/lib/render.mjs` | Replace 4-way `When:` projections with `Intent View` (pre-Gate-0) and `Expanded View` (post-Gate-0 with locked-by-default Intent reference; delta-only on same-session continuation) |
| Round & escalation hygiene | `govkit/bin/lib/finding-core.mjs`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/rules/ratings.md` | Separate plan/delivery review rounds from execution replans; necessity-before-escalation criteria; provisional task-readiness signals (`>5` steps, `>4` files, `~60k` tokens); middle/high rating anchors |
| Follow-up fixes | `govkit/bin/text-limits.mjs`, `text-size-core.mjs`, `record-cmd.mjs`, `deliver.mjs`, stale docs | Add `--check` flag to `text-limits.mjs`; fix `changesBetween`; preserve rejection text in `## Not accepted`; clean up stale texts; regression test `reviewReadiness` |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/cards/planning.md` | remove | Work out with the owner what is wanted in Phase 1, then plan the chosen item | card `planning` | Retired by `planning` R15 and `proportion` R3 |
| `govkit/cards/planning.md` | add | Additive-reveal Intent View before Gate 0 and Expanded View after Gate 0 (Intent locked-by-default), advancing with `govkit advance <name>`. | card `planning` | Required by `planning` R15 and `proportion` R3 |
| `govkit/cards/plan-review.md` | remove | 8. review `level-right` · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding. | card `plan-review` | Retired named-path route phrasing under `proportion` R3 |
| `govkit/cards/plan-review.md` | add | Confirm the three ratings, mechanical floors, and provisional task-readiness signals; an under-rated dimension or bypassed floor is a finding. | card `plan-review` | Required by `proportion` R2–R3 and `calibrate-task-readiness-on-accepted-del-20261217` |
| `govkit/cards/delivery-review.md` | remove | 5. review `stays-within-plan` · The owner approved the item of simple work, and was shown no parts and no tasks: the planner wrote those after the yes, and no one reviewed them. Read the result against the item, then against the planner's tasks and Parts affected. Did the result stay within what the item says changes, and clear of what it lists as not included? A result that goes outside the item is a finding, also where a task asked for it. | card `delivery-review` | Retired `simple` path wording under `review` R1 |
| `govkit/cards/delivery-review.md` | add | When Gate 3 returned `none`, check the delivery directly against `# Intent`, `# Plan`, and `Not included` in `change.md`. | card `delivery-review` | Required by `review` R1 and `proportion` R3 |
| `govkit/cards/completion.md` | remove | 4. act `merge-on-yes` · Take the route `accepted` with no owner words. | card `completion` | Retired `simple` route phrasing under `completion` R1 |
| `govkit/cards/completion.md` | add | When Gate 7 returns `auto-merge`, merge on Gate 0 approval after Gate 6 and project check pass, and print the diff and proof report. | card `completion` | Required by `completion` R1–R2 |
| `govkit/rules/ratings.md` | remove | Mark in-place at Phase 1 end only with all ratings low: wording or a setting value in one or two safe-listed files, no code or requirement change, and one look or command shows it right. | rule `ratings` | Retired `in-place` path under `proportion` R2–R3 |
| `govkit/rules/ratings.md` | add | Anchor middle/high risk (including agent-facing instructions and review/approval sequencing), enforce protected-surface floors, and apply the one-way post-Gate-0 ratchet. | rule `ratings` | Required by `proportion` R2–R3 and ratings follow-ups |
| `govkit/rules/always.md` | remove | - **Done in place:** approved wording or setting edit on the safe list, no requirement change. Intake edits only after the kit marks it in place. | rule `always` (regenerated into `AGENTS.md`) | Retired 4 named paths under `proportion` R3 |
| `govkit/rules/always.md` | add | Stateless Gates 0–7 with mechanical floors govern stops: the owner stops only at due Gates 0, 2, 4, or 7 (and `auto-merge` skips Gate 7 when eligible). | rule `always` (regenerated into `AGENTS.md`) | Required by `proportion` R3 and `owner-approvals` R8 |
| `govkit/rules/findings.md` | remove | - **Tasks:** amend in planning; stop for the owner if the simple path bars amendment. | rule `findings` | Retired `simple` path reference under `proportion` R3 |
| `govkit/rules/findings.md` | add | Count plan-review and delivery-review failure rounds separately from execution replans; require necessity before escalating a finding into separate work. | rule `findings` | Required by `count-review-failure-rounds-separately-f-20261217` and `require-necessity-before-escalating-a-fi-20261217` |
| `govkit/rules/follow-ups.md` | add | Distinguish observed failure, unavoidable safety constraint, and prediction, and try local correction, re-slicing, in-scope replanning, or deferral before proposing separate work. | rule `follow-ups` | Required by `require-necessity-before-escalating-a-fi-20261217` |
| `govkit/records/change.md` | remove | > Rule `ratings`; Phase 1 ratings stay `(first guess)` until made firm from Parts affected. | template `records/change.md` | Replace Phase 1 wording with Gate 0 wording under `proportion` R2 |
| `govkit/records/change.md` | add | > Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until made firm from Parts affected, then follow the one-way ratchet. | template `records/change.md` | Required by `proportion` R2 |
| `govkit/records/items.md` | remove | > For simple or in-place work, say briefly why this is enough. | template `records/items.md` | Retired `simple`/`in-place` wording under `proportion` R3 |
| `govkit/records/items.md` | add | > For low-risk localized work, state briefly why proofs cover every scenario. | template `records/items.md` | Required by `completion` R2 |
| `govkit/preamble/findings-route.md` | remove | An open finding stops work at the next non-review step, before any approval or write. Take no route other than `findings` while a line is open. | preamble `findings-route` | Align with `govkit advance` findings gating under `planning` R15 |
| `govkit/preamble/findings-route.md` | add | An open finding stops `govkit advance` before any approval or build gate passes until resolved. | preamble `findings-route` | Required by `planning` R15 |

## Research relied on
- Question 1 / Report 1 (`research.report.md`, entry 1; stopped at source budget): mapped principal named-path callers (`plan.mjs`, `ask-composer.mjs` `followsBasic` duplication, `level.mjs`, `action.mjs`, `complete.mjs`, `render.mjs`), `section-hash.mjs` / `change-artifact.mjs` APIs, `git interpret-trailers` compatibility, and all 11 taken-up follow-ups plus the 2 out-of-scope `execution-safety` follow-ups.
- Question 2 / Report 2 (`research.report.md`, entry 2; stopped at source budget): 35-plan retrospective ledger census showing findings across ratings and task-size groups, `slim-ceremony-and-triage` round-counter trace (entries 6, 17, 20), and incident analysis from `#312`, `#341`, `#343`, `#354`, `#355`.
- Question 3 / Report 3 (`research.report.md`, entry 3; stopped at source budget): mapped `planning.md` 4-way projection (`12,576` B, 0 headroom), all path-bound kit-text files, capability deltas across 6 capabilities, and candidate test pins.
- Planner research note (`research.note.md`): measured actual non-`plans/` git diff lines and changed file counts across all 72 accepted plans (`<=50` L 13%, `51–150` L 25%, `151–400` L 50%, `401+` L 90%; `<=5` F 20%, `6–10` F 50%, `11+` F 83%) and verified `deliver.mjs:reviewReadiness`, `text-size-core.mjs:changesBetween`, and `record-cmd.mjs:417` `Not accepted` prefill directly.

## Tasks

### Tests
- Stateless Gates 0–7 evaluation, protected-surface mechanical floors, Gate 6 diff thresholds (50L/2F in-context; 150L/5F worker/loop), Gate 7 `auto-merge` (`risk: low` + `reach: low` + clean Gate 6 + no manual/waiver/limit-raise), one-way ratchet, and `Govkit-Gate:` trailer formatting/parsing · risk of path-jump regression or bypassed review floors · pure in-process unit tests in `tests/govkit/gates-core.test.mjs` + `code-boundaries.test.mjs` · Task 1
- Delegated `follows()`/`ask-composer.mjs` gate trace output and `level.mjs` one-way ratchet on `change.md` and legacy `plan.md` · risk of `plan.mjs`/`ask-composer.mjs` drift or agent relaxing ratings without owner words · in-process tests in `tests/govkit/plan.test.mjs` · Task 2
- Separate review-failure round counting (`roundsSince`), `text-limits.mjs --check` non-zero exit, `changesBetween` covering both limit lists, and `Not accepted` rejection text preservation · risk of premature 3-round stop on first delivery review, silent text-limit failures, or dropped rejection reasons · in-process tests in `tests/govkit/text-limits.test.mjs`, `tests/govkit/record.test.mjs`, and `tests/govkit-slow/action-corrections.test.mjs` · Tasks 3, 9
- `govkit advance <name>` validation, commit trailers, auto-skip, `# Intent` hash invalidation, findings block, Gate 7 `auto-merge` vs `owner-accept`, and real non-mocked CLI smoke run in a cleaned temp repo · risk of broken transition choreography or unsafe merge · integration tests in `tests/govkit/advance.test.mjs` and slow-lane updates in `tests/govkit-slow/` · Tasks 4, 9, 10
- Additive-reveal `planning.md` rendering (`Intent View`, `Expanded View`, same-session delta vs fresh session) and byte-limit enforcement · risk of broken card rendering or hidden text-limit growth · in-process tests in `tests/govkit/render.test.mjs`, `tests/govkit/inputs.test.mjs`, `tests/govkit/text-limits.test.mjs`, and `node govkit/bin/check-cards.mjs` · Tasks 5, 6, 8

### Documentation
- `AGENTS.md` · every agent session in this repository · project agent rules & regenerated managed static block · replace 4 named paths with Gates 0–7, mechanical floors, `govkit advance`, and clean stale capability count · Task 7

### 1. Build pure stateless gate engine (`gates-core.mjs`) and unit tests
Realizes: A rating follows the facts; The ratings decide which steps are done; Every path leaves the same trace; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; Everything written is checked at least once, and the ledger attests to it
Write: `new: govkit/bin/lib/gates-core.mjs`, `new: tests/govkit/gates-core.test.mjs`
Read: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`, `tests/govkit/code-boundaries.test.mjs`
Verify: command
Actions: none
- 1.1 `new: tests/govkit/gates-core.test.mjs`: write red-first unit tests covering Gates 0–7 verdicts, protected-surface floors (`capabilities/`, `govkit/cards/`, `govkit/rules/`, `govkit.yaml`), Gate 6 diff thresholds (50L/2F in-context; 150L/5F worker/loop), Gate 7 `auto-merge` (`risk: low` + `reach: low` + clean Gate 6 + zero open findings/manual scenarios/waivers/limit raises) vs `owner-accept`, one-way post-Gate-0 ratchet and owner-word overrides, and `Govkit-Gate:` trailer format/parse.
- 1.2 `new: govkit/bin/lib/gates-core.mjs`: implement pure zero-I/O `evaluateGates(snapshot)`, `protectedSurfaceTouched(paths)`, `effectiveRatchet(history, current)`, `formatGateTrace(verdicts)`, `formatGateTrailer(entry)`, and `parseGateTrailers(trailers)` so all tests pass and `code-boundaries.test.mjs` stays green.
Proof: `node --test tests/govkit/gates-core.test.mjs tests/govkit/code-boundaries.test.mjs` passes (red-first before 1.2, green after).
Where: a worker
Profile: strong-executor: owns the pure stateless gate decision table, mechanical floors, one-way ratchet, and trailer schema

### 2. Retire duplicated 4-path logic in `plan.mjs`, `ask-composer.mjs`, `level.mjs`, and `level-core.mjs`
Realizes: A rating follows the facts; The ratings decide which steps are done; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/level-core.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/change-artifact.mjs`, `tests/govkit/plan.test.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 2.1 `govkit/bin/lib/plan.mjs`: delegate `follows()` to `gates-core.mjs` and remove legacy `WAYS` 4-path branching while keeping legacy `plan.md` parsing intact and staying under `code-limits.txt`.
- 2.2 `govkit/bin/lib/ask-composer.mjs`: remove duplicated `followsBasic` / `WAYS`, delegate to `gates-core.mjs`, and include the 1-line projected gate trace in Gate 0 asks (`intentShown`).
- 2.3 `govkit/bin/lib/level-core.mjs`: support reading and rewriting `Risk:` / `Openness:` / `Reach:` inside `change.md` (`## Ratings & models`) as well as legacy `plan.md`, and drop obsolete `in-place` mark helpers where replaced by gates.
- 2.4 `govkit/bin/lib/level.mjs`: enforce the one-way post-Gate-0 ratchet (agent raises with `--why`; lowering a rating or overriding a gate requires `--owner "<words>"` recorded without invalidating already-approved sections).
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: strong-executor: removes duplicated path-selection seams across four core library modules while preserving legacy compatibility

### 3. Fix review-failure round counting, `Not accepted` preservation, `text-limits --check`, and `changesBetween`
Realizes: Every path leaves the same trace; The owner accepts what they can observe; Everything written is checked at least once, and the ledger attests to it
Write: `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size-core.mjs`
Read: `govkit/bin/lib/ledger-state.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/record.test.mjs`, `tests/govkit-slow/action-corrections.test.mjs`
Verify: command
Actions: none
- 3.1 `govkit/bin/lib/finding-core.mjs`: count plan-review and delivery-review failure rounds separately from execution replans/profile stops in `roundsSince` so the first delivery review is round 1 while retaining `STOP_AT = 2`.
- 3.2 `govkit/bin/lib/record-cmd.mjs`: stop prefilling `## Not accepted` with `none` unconditionally so `not accepted` routes preserve open rejection reasons or refuse an empty rejection.
- 3.3 `govkit/bin/text-limits.mjs`: add `--check` mode that exits non-zero on any over-limit, under-limit, missing, or stale entry in `govkit/text-limits.txt`.
- 3.4 `govkit/bin/lib/text-size-core.mjs`: update `changesBetween` to inspect both `LIST_PATH` (`govkit/text-limits.txt`) and `START_LIST_FILE` so limit changes on either file are caught.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/record.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: four localized, mechanically provable fixes in distinct modules

### 4. Implement `govkit advance <name>`, `Govkit-Gate:` trailers, and Gate 7 `auto-merge`
Realizes: The ratings decide which steps are done; Every path leaves the same trace; Planning runs in two code-rendered phases; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; Everything written is checked at least once, and the ledger attests to it
Write: `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/action-core.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`
Verify: command
Actions: none
- 4.1 `new: govkit/bin/lib/advance.mjs`: implement `advance(ctx, name, opts)` that validates only sections due for the active gate, blocks on open findings before approval/build gates, commits with `git interpret-trailers`-compatible `Govkit-Gate:` trailers, evaluates Gates 0–7 via `gates-core.mjs`, auto-skips `none`/`skip` gates without empty record sections, dispatches isolated reviewers (`hand.mjs`) or `loop.mjs`, invokes Gate 7 completion, and prints the 1-line gate trace.
- 4.2 `govkit/bin/govkit.mjs`: wire `govkit advance <name> [--owner "<words>"] [--check]` into CLI dispatch and usage help.
- 4.3 `govkit/bin/lib/complete.mjs`: generalize `simple` auto-completion into Gate 7 `auto-merge` reusing existing merge, project-check, requirement-delta application, and approval safety, printing diff + proof report + cost, and blocking on open findings.
- 4.4 `govkit/bin/lib/action-core.mjs`: align `nextDecision`, `followsOf`, and `routeDue` with `gates-core.mjs` while keeping `route`, `open`, and `record submit` as thin compatibility adapters.
Proof: `node --test tests/govkit/check-route.test.mjs tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/open.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns the advance orchestrator, trailer commits, and Gate 7 merge safety integration

### 5. Implement additive-reveal planning renderer (`render.mjs`), `text-size.mjs`, and `action.mjs` wiring
Realizes: Planning runs in two code-rendered phases; Every path leaves the same trace
Write: `govkit/bin/lib/render.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/bin/lib/action.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/cards/planning.md`, `tests/govkit/render.test.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 5.1 `govkit/bin/lib/render.mjs`: replace 4-way `projectPlanning` (`in-place|simple|ask-first|review-first`) with additive-reveal `Intent View` (before Gate 0) and `Expanded View` (after Gate 0, keeping Intent as a locked-by-default reference; printing only the newly unlocked block on same-session continuation, or the combined view once for a fresh session).
- 5.2 `govkit/bin/render.mjs`: update CLI flags for additive-reveal views (`--view intent|expanded`, `--delta`) while staying under `code-limits.txt`.
- 5.3 `govkit/bin/lib/text-size.mjs`: measure the two additive-reveal planning stage keys (`planning/intent`, `planning/expanded`) instead of the four legacy keys (`planning/intent`, `meaning`, `open`, `simple`).
- 5.4 `govkit/bin/lib/action.mjs`: wire `start planning` and `next` to the additive-reveal views and `gates-core.mjs` while staying under `code-limits.txt`.
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/inputs.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: strong-executor: coordinates additive-reveal card rendering, byte measurement, and start-planning wiring under code-limits

### 6. Rewrite `planning.md` as additive-reveal card and align `plan-review.md`, `delivery-review.md`, `completion.md`
Realizes: Planning runs in two code-rendered phases; The ratings decide which steps are done; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; Everything written is checked at least once, and the ledger attests to it
Write: `govkit/cards/planning.md`, `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/lib/render.mjs`, `govkit/text-limits.txt`
Verify: structural
Actions: none
- 6.1 `govkit/cards/planning.md`: replace the 4-way projected card with a compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent locked-by-default) using `govkit advance <name>`, shrinking file bytes below 12,576 B.
- 6.2 `govkit/cards/plan-review.md`: replace named-path `level-right` wording with Gate 3 rating, mechanical-floor, and provisional task-readiness checks (`>5` steps, `>4` files, `~60k` tokens as review prompts).
- 6.3 `govkit/cards/delivery-review.md`: replace `simple`-path `stays-within-plan` wording with Gate 6 checks against `# Intent` and `# Plan` in `change.md` when Gate 3 returned `none`.
- 6.4 `govkit/cards/completion.md`: align completion steps with Gate 7 `auto-merge` (print diff + proof report + cost) vs `owner-accept`.
Proof: `node --test tests/govkit/render.test.mjs` passes with additive-reveal planning views and planning.md strictly under 12,576 bytes.
Where: a worker
Profile: high.planner: final wording of four core kit cards subject to kit-text byte limits and placement rules

### 7. Update kit rules (`ratings.md`, `always.md`, `findings.md`, `follow-ups.md`) and regenerate `AGENTS.md`
Realizes: A rating follows the facts; The ratings decide which steps are done; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Write: `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `AGENTS.md`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/render.mjs`, `govkit/text-limits.txt`
Verify: structural
Actions: none
- 7.1 `govkit/rules/ratings.md`: remove `in-place` and stale reviewer-model wording; add concrete middle/high risk anchors (including agent-facing instructions and review/approval sequencing), protected-surface floors, and one-way post-Gate-0 ratchet.
- 7.2 `govkit/rules/always.md`: replace the four named paths (`done in place`, `simple`, `beyond simple with/without choice`) with stateless Gates 0–7, mechanical floors, and `govkit advance` transitions.
- 7.3 `govkit/rules/findings.md`: replace `simple` path reference; state separate plan/delivery review failure round counting from execution replans and necessity-before-escalation criteria.
- 7.4 `govkit/rules/follow-ups.md`: add necessity-before-escalation criteria (distinguish observed failure, unavoidable safety constraint, and prediction; try local correction, re-slicing, in-scope replanning, or deferral before proposing separate work; preserve genuine preventive safety stops).
- 7.5 `AGENTS.md`: regenerate the managed static block via `node govkit/bin/render.mjs --static`, update the `end with route` line to `govkit advance`, and clean stale capability-count text.
Proof: `node --test tests/govkit/framework.test.mjs` passes with updated rules and regenerated static AGENTS.md block.
Where: a worker
Profile: high.planner: final wording of core kit rules and regenerated AGENTS.md static block

### 8. Update templates (`records/change.md`, `records/items.md`, `preamble/findings-route.md`) and ratchet `govkit/text-limits.txt`
Realizes: A rating follows the facts; Every path leaves the same trace; Planning runs in two code-rendered phases
Write: `govkit/records/change.md`, `govkit/records/items.md`, `govkit/preamble/findings-route.md`, `govkit/text-limits.txt`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size.mjs`
Verify: structural
Actions: none
- 8.1 `govkit/records/change.md`: replace Phase 1 / stale `Where here` wording with pre-Gate-0 ratings and one-way ratchet guidance.
- 8.2 `govkit/records/items.md`: replace `simple or in-place` wording with low-risk localized proof-only guidance.
- 8.3 `govkit/preamble/findings-route.md`: align open-finding stop wording with `govkit advance`.
- 8.4 `govkit/text-limits.txt`: update stage keys from the 4 legacy planning projections to `planning/intent` and `planning/expanded`, run `node govkit/bin/text-limits.mjs --lower`, and verify zero unapproved file raises with `node govkit/bin/text-limits.mjs --check`.
Proof: `node --test tests/govkit/text-limits.test.mjs` passes with clean text-limits measurement and zero unapproved raises.
Where: a worker
Profile: high.planner: final wording of record templates, preamble, and measured text-limits ratchet

### 9. Add fast unit/regression tests for `advance`, round counting, `text-limits --check`, and `Not accepted`
Realizes: A rating follows the facts; The ratings decide which steps are done; Every path leaves the same trace; Planning runs in two code-rendered phases; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; Everything written is checked at least once, and the ledger attests to it
Write: `new: tests/govkit/advance.test.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/record-cmd.mjs`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 9.1 `new: tests/govkit/advance.test.mjs`: prove `govkit advance` happy path (Gate 0 -> auto-skip -> Gate 6 -> Gate 7 `auto-merge` with diff + proof report and `Govkit-Gate:` trailers), `# Intent` hash invalidation, protected-surface floor forcing `isolated` review, one-way ratchet blocking agent downgrade, and open findings blocking advance.
- 9.2 `tests/govkit/text-limits.test.mjs`: add regression tests for `text-limits.mjs --check` non-zero exit on over/under/missing/stale entries and `changesBetween` covering both limit files.
- 9.3 `tests/govkit/record.test.mjs`: add regression tests proving `Not accepted` preserves open rejection reasons (never overwritten with `none`) and `roundsSince` separates execution replans from review-failure rounds.
Proof: `node --test tests/govkit/advance.test.mjs tests/govkit/gates-core.test.mjs tests/govkit/text-limits.test.mjs tests/govkit/record.test.mjs` passes.
Where: a worker
Profile: strong-executor: writes cross-gate workflow assertions and regression tests for taken-up follow-ups

### 10. Align affected slow-lane tests, prove `reviewReadiness` guard, and run real end-to-end CLI smoke check
Realizes: The ratings decide which steps are done; Every path leaves the same trace; Planning runs in two code-rendered phases; A change reaches the default branch only on the owner's yes; Everything written is checked at least once, and the ledger attests to it
Write: `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`, `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`, `tests/govkit-slow/open.test.mjs`
Read: `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/complete.mjs`, `tests/TESTING.md`
Verify: command
Actions: none
- 10.1 `tests/govkit-slow/action-corrections.test.mjs`: update round-counter assertions to prove execution replans do not count toward the first delivery-review failure round (`count-review-failure-rounds-separately-f-20261217`).
- 10.2 `tests/govkit-slow/deliver.test.mjs`: add/verify regression test proving `reviewReadiness` refuses to start independent delivery review while a check is still running or non-current (`start-independent-delivery-review-only-w-20261214`).
- 10.3 `tests/govkit-slow/complete-merge.test.mjs`: update completion tests for Gate 7 `auto-merge` (low risk + low reach + proof-only) vs `owner-accept` and open-finding block.
- 10.4 `tests/govkit-slow/action-intent.test.mjs`: update intent/Gate 0 assertions for 1-line projected gate trace and additive-reveal planning start.
- 10.5 `tests/govkit-slow/open.test.mjs`: update open/ratchet tests and verify a real non-mocked `node govkit/bin/govkit.mjs advance` end-to-end smoke run in a temporary git repo cleaned up on exit.
Proof: `node --test tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/action-intent.test.mjs tests/govkit-slow/open.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns slow-lane test alignment and real non-mocked end-to-end CLI smoke proof

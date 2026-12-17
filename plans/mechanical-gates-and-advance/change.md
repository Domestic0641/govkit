# Intent
Items: mechanical-gates-and-advance

## Purpose
- proportion, planning, completion, owner-approvals, review, kit-text: Four named paths (`in-place`, `simple`, `ask-first`, `review-first`), a 12.7 KB 4-way projected `planning.md`, and manual `record submit` + `route` transitions create path-jump bugs and heavy prompt ceremony. Pure mechanical gate functions with mechanical floors and one `govkit advance` command remove the branching while preserving verification rigor.

## Ratings & models
Risk: high: Replaces the four named paths and modifies core review, approval, and completion gate checks (including Gate 7 auto-merge); a false skipped approval could silently merge and publish unauthorized work that branch revert cannot undo. Independent delivery review is required.
Openness: middle: The wanted item specifies Gates 0–7, mechanical floors, one-way ratchet, and govkit advance, while reconciling the empirical validation wording, Gate 7 low/low requirement text, and review R4/R8 deltas require owner confirmation.
Reach: high: Parts affected spans govkit/bin/lib/ core routing/review/completion/render modules, 11 kit-text files, both limit lists, 4 maintained docs, AGENTS.md, 5 capability specs, and fast/slow test suites across every govkit stage.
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
- proportion: change The ratings decide which steps are done (R3) (10 scenarios)
- proportion: change Every path leaves the same trace (R4) (4 scenarios)
- planning: change Planning runs in two code-rendered phases (R15) (6 scenarios)
- completion: change A change reaches the default branch only on the owner's yes (R1) (4 scenarios)
- completion: change The owner accepts what they can observe (R2) (6 scenarios)
- owner-approvals: change The owner is stopped only to approve what is wanted, to approve the plan and to accept the change (R8) (6 scenarios)
- review: change Everything written is checked at least once, and the ledger attests to it (R1) (7 scenarios)
- review: change The delivery passes only after mechanical checks and review against the plan (R4) (15 scenarios; updates `Who reviews the delivery`)
- review: change After two rounds of findings the owner is asked (R8) (7 scenarios; updates `Every unsupervised retry counts`)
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
- Retire the four named paths (`in-place`, `simple`, `ask-first`, `review-first`) and replace them with pure stateless mechanical gates (Gates 0–7) declared in a configurable, schema-validated `govkit/config/gates.yaml` object (not hardcoded in JS), backed by mechanical floors on protected surfaces (including `govkit/config/gates.yaml` and declared capability deltas) and diff size, a one-way post-Intent ratchet, and affirmative proof + intent-fit verification even when Gate 6 is `none`.
- Add `govkit advance <name>` as the single happy-path transition command and `govkit framework [gates|cards|rules|records|profiles]` as the human-readable CLI inspector rendering `# Gates` from `govkit/config/gates.yaml` alongside cards, rules, records, and profiles (keeping `route`/`record submit`/`open` and legacy `plan.md` readers as thin compatibility adapters).
- Replace the 4-way projected `govkit/cards/planning.md` with a compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent locked-by-default), update both `govkit/text-limits.txt` and `govkit/start-limits.txt`, update the 4 maintained policy/user docs under `govkit/docs/`, and resolve all 11 taken-up follow-ups with matching owner-approved requirement deltas (`proportion` R2/R3, `review` R4/R8).
- Raise `Risk` to `high` (independent delivery review required) and leave out warm single-session planner/executor (`unified-planner-and-fast-execution`), changes to queued `automatic-in-place`, periodic triage commands, and the two open `execution-safety` follow-ups not listed in the item.

## Decisions

### Approve revised item deltas (`proportion` R2/R3 and `review` R4/R8)
- **Ask:** Approve the four item-text amendments in `mechanical-gates-and-advance`: (1) reconcile `proportion` R3 Gate 7 to require `owner-accept` when risk or reach is `middle` or `high` (matching `completion` R1 and your low/low decision); (2) amend `review` R4 (`Who reviews the delivery`) so Gate 6 `none` is permitted only for small (`<=50` lines and `<=2` files), low-risk, non-protected in-context edits with clean `deliver-check` and affirmative proof of every scenario and intent fit; (3) amend `review` R8 (`Every unsupervised retry counts`) so plan-review, delivery-review, and execution recovery rounds are counted separately (`STOP_AT = 2` per cycle); and (4) update `proportion` R2 (`Rating dimensions validated by project evidence`) to state honestly that retaining `risk`, `openness`, and `reach` with mechanical floors is a policy judgment informed by the 72-plan census because retrospective review exposure confounds statistical separation?
- **Choice:** Apply all four exact item-text amendments so `completion` R3 applies consistent, owner-approved requirement text to `capabilities/` without contradicting `review` R4/R8 or overclaiming statistical validation.
- **Why:** Plan review caught that `proportion` R3 Gate 7 still said `high` (not `middle or high`), `review` R4 required fresh review whenever the planner carried out tasks, `review` R8 counted execution blocks and both review kinds together, and research `#385` showed retrospective confounding prevents proving incremental rating signal statistically (35-plan census: risk low/mid/high delivery findings 5/10, 15/17, 8/8; reach low/mid/high 2/5, 12/15, 14/15; openness low/mid/high plan findings 6/17, 17/17, 1/1; 72-plan non-`plans/` diff census: `<=50`L 1/8, `51–150`L 2/8, `151–400`L 8/16, `401+`L 36/40; `<=5`F 3/15, `6–10`F 5/10, `11+`F 39/47). Task-readiness signals (`>5` steps, `>4` files, `~60k` tokens) are explicitly framed as uncalibrated provisional review prompts, not validated cutoffs.
- **Rejected:** Leaving item text inconsistent with `completion` R1 / `review` R4 & R8 (would violate `only the owner changes requirements` and break `completion` R3 exact application), or claiming retrospective counts statistically prove incremental rating power.

### Preserve surviving cross-capability obligations and separate rating updates from `# Intent` hash
- **Choice:** Preserve `owner-approvals` R1/R10 (`approve and hold` semantics on every owner gate), `execution`, `sessions`, and `model-selection` obligations unchanged. Separate `## Ratings & models` from the `# Intent` scope hash in `section-hash.mjs` so legitimate post-Gate-0 rating raises (or owner overrides) recorded via `level.mjs` + ledger do not invalidate approved `# Intent`, while any edit to `Purpose`, `What changes`, `Definition of Done`, `Not included`, or `Capability deltas` immediately invalidates Gate 0; reject simultaneous scope drift, stale checked hashes, or trailers alone as authority.
- **Why:** Prevents a legitimate one-way ratchet raise from triggering spurious Gate 0 re-approvals while preserving strict tamper detection on approved intent and all surviving cross-capability safeguards.
- **Rejected:** Hashing `## Ratings & models` inside `# Intent` (breaks post-Gate-0 escalation) or trusting `Govkit-Gate:` trailers alone as authority (violates `only the owner decides` and outside `git interpret-trailers` best practice).

### Pure gate engine (`gates-core.mjs`), declarative `govkit/config/gates.yaml`, `govkit framework` inspector, and `complete-core.mjs` extraction
- **Choice:** Declare Gates 0–7, mechanical floors (including `govkit/config/gates.yaml` itself), diff thresholds (`50L/2F` in-context, `150L/5F` worker/loop), required sections/records, and Gate 7 `auto-merge` rules in a separate schema object (`new: govkit/config/gates.yaml`, matching `govkit/config/model-roles.yaml`). `new: govkit/bin/lib/gates-core.mjs` is a pure zero-I/O schema-validated evaluator of the parsed `gates.yaml` config (failing closed on invalid config, with no hardcoded gate rules/thresholds). Expose `framework.mjs`'s `assemble()` (extended with a `# Gates` section rendered from `govkit/config/gates.yaml`) as `govkit framework [gates|cards|rules|records|profiles]` so owners can inspect and modify gate rules without touching JS. Gate 3 evaluates planned `Parts affected`/`Write:` paths PLUS declared item `Capability deltas` and planned file/task counts; if execution later grows past thresholds or touches a protected surface, the one-way ratchet requires isolated review and any due pre-build stop (even if later shrunk). Gate 6 `none` and Gate 7 `auto-merge` require affirmative current passing proof for EVERY scenario plus mechanical intent-fit verification against `# Intent` and `Not included` and merge-candidate HEAD equality. Extract pure Gate 7 verdict/report helpers into `govkit/bin/lib/complete-core.mjs` (code-design §4) so `complete.mjs` stays under `code-limits.txt`. Pin `advance.mjs` contracts for research/execution selection, idempotent restart after commit before dispatch, and hold/review/proof enforcement across both `advance` and compatibility adapters (`plan-state.mjs`, `deliver.mjs`, `action.mjs`).
- **Why:** Keeps gate policy inspectable and modifiable without editing JS, avoids bloating agent prompt cards with machine-evaluated thresholds/globs, gives the owner a single human-readable view of the entire kit via `govkit framework`, and closes pre-build blind spots, late diff expansion, unverified `none` deliveries, double-dispatch on retry, and `complete.mjs` line-limit pressure.
- **Rejected:** Hardcoding gate thresholds/floors in JS, embedding gate rules inside markdown cards (splits one pipeline across 5 cards and burns prompt tokens), checking only post-build merge-base diffs, or relying on absence of manual scenarios without affirmative proof of every scenario.

### Green-boundary slicing, both limit lists, additive-reveal card, and maintained docs
- **Choice:** Keep temporary `WAYS` compatibility export in `plan.mjs` until `render.mjs`, `text-size.mjs`, and `action.mjs` switch, moving `govkit/cards/planning.md` and `render.mjs` + `render.test.mjs` together in one green task. Update both `govkit/text-limits.txt` and `govkit/start-limits.txt` for `planning/intent` and `planning/expanded` (disclosing exact measured UTF-8 sizes at acceptance under `kit-text` R2). Update `govkit/preamble/findings-route.md` (preserving the open-finding stop across `advance` and all compatibility adapters) BEFORE regenerating `AGENTS.md` via `node govkit/bin/render.mjs --static`. Update maintained user/policy docs (`govkit/docs/ratings-policy.md`, `action-command.md`, `completion.md`, `hand-over.md`).
- **Why:** Guarantees every task boundary is independently green with direct red/green tests, keeps both limit ratchets accurate, and avoids stale generated rules or contradictory docs.
- **Rejected:** Breaking callers between tasks, updating only `text-limits.txt` while ignoring `start-limits.txt`, or leaving `govkit/docs/` prescribing the retired four paths.

## Simpler alternatives considered
- Keeping the 4 named paths and only adding mechanical floors on top of `follows()` — rejected because it preserves the 4-way `planning.md` projection, `plan.mjs`/`ask-composer.mjs` duplication, and path-jump bugs.
- Dropping `govkit advance` and keeping manual `record submit` + `route` + `hand` — rejected because the item requires one transition command with auto-skip and `Govkit-Gate:` trailers.

## Risks and assumptions
- Assumes: Research reports `#381`, `#383`, `#385` stopped at bounded source budgets (explicitly disclosed per `govkit rule research`); supplemented by planner notes `#386` (72-plan actual non-`plans/` git diff census + code seam verification) and the new planner note (brief outside-practice check on `git interpret-trailers` CI gates + `capabilities/review.md` R4/R8 and `govkit/docs/` audit); accepted-delivery cost curves for task readiness remain unmeasured so `>5` steps / `>4` files / `~60k` tokens are provisional review prompts only (checked: git log/diff census, web search, capability and docs grep).
- Risk: A Gate 7 `auto-merge` or skipped-approval defect could silently merge and publish unauthorized work → mitigated by raising `Risk` to `high` (mandatory independent delivery review), locking `auto-merge` to `risk: low` AND `reach: low`, requiring affirmative current proof of every scenario + mechanical intent-fit + merge-candidate HEAD equality + passing project check, and never treating trailers alone as authority.
- Risk: Late diff expansion or declared capability deltas could bypass Gate 3 → mitigated by evaluating planned writes + declared item capability deltas at Gate 3 and enforcing monotonic one-way ratchet re-checks during execution/delivery.
- Risk: Updating `govkit/text-limits.txt` and `govkit/start-limits.txt` stage keys could introduce hidden growth → mitigated by measuring both files with `text-limits.mjs --check`, targeting strictly lower bytes on `planning.md`, and disclosing exact UTF-8 measurements at acceptance.

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| mechanical-gates-and-advance | A rating follows the facts | Rating before Gate 0 | `# Intent` requires `risk`, `openness`, and `reach` with reasons before Gate 0 approval; queued items need not be rated yet | proof |
| mechanical-gates-and-advance | A rating follows the facts | The ask at Gate 0 | Gate 0 ask displays ratings with reasons and a 1-line projected gate trace | proof |
| mechanical-gates-and-advance | A rating follows the facts | Firm ratings from parts affected | `# Plan` firms reach from Parts affected and risk from chosen approach; Gate 2/4 stops show firm ratings | proof |
| mechanical-gates-and-advance | A rating follows the facts | One-way ratchet on new facts | Post-Gate-0 escalation raises rigor/ratings without invalidating `# Intent` scope hash, records why, and runs newly required gates before continuing (even if diff later shrinks) | proof |
| mechanical-gates-and-advance | A rating follows the facts | A rating that looks too high | Agent may note a rating looks too high, but gate rigor stays unchanged without owner words | proof |
| mechanical-gates-and-advance | A rating follows the facts | Cost alone | Cost alone never relaxes a rating or gate | proof |
| mechanical-gates-and-advance | A rating follows the facts | Rating dimensions validated by project evidence | Completed `plans/` audit (35-plan ledger census + 72-plan diff census) distinguishes measured patterns from policy choices and owner confirms retained dimensions and floors | owner |
| mechanical-gates-and-advance | A rating follows the facts | The owner overrides a rating or gate | Owner override updates the rating/gate immediately with owner words recorded and does not re-approve already-approved sections | proof |
| mechanical-gates-and-advance | A rating follows the facts | Rating at the end of Phase 1 | Retired scenario replaced by `Rating before Gate 0` | proof |
| mechanical-gates-and-advance | A rating follows the facts | The ask about what is wanted | Retired scenario replaced by `The ask at Gate 0` | proof |
| mechanical-gates-and-advance | A rating follows the facts | At the ask | Retired scenario replaced by `Firm ratings from parts affected` | proof |
| mechanical-gates-and-advance | A rating follows the facts | Simple work after the yes | Retired scenario replaced by `One-way ratchet on new facts` | proof |
| mechanical-gates-and-advance | A rating follows the facts | A new fact | Retired scenario replaced by `One-way ratchet on new facts` | proof |
| mechanical-gates-and-advance | A rating follows the facts | The owner names the simple path | Retired scenario replaced by `The owner overrides a rating or gate` | proof |
| mechanical-gates-and-advance | A rating follows the facts | The owner sets a rating | Retired scenario replaced by `The owner overrides a rating or gate` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 0 — Intent | New or scope-hash-changed `# Intent` stops at Gate 0 with 1-line gate projection; unchanged scope hash passes | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 1 — Research | Gate 1 runs inline for bounded checks or dispatches research worker for broad audits/outside sources | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 2 — Design Stop | `Ask:` tradeoffs, unapproved always-ask actions, or middle/high openness stop at Gate 2; otherwise Gate 2 skips | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 3 — Plan Review | Low risk + low openness + localized + no protected surface or declared capability delta returns `none`; otherwise dispatches `isolated` plan review | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 4 — Pre-Build Stop | Stops when Gate 2 was skipped and Gate 3 ran `isolated`, or Gate 3 altered meaning/scope; otherwise auto-proceeds | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 5 — Execution | Blocks build before pre-build gate passes and routes to in-context, worker, or `loop.mjs` by task/file/verification/complexity | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 6 — Delivery Review | Always runs `deliver-check` first; returns `isolated`, `same-context`, or `none` per risk, flags, protected floor, diff thresholds, and affirmative proof + intent fit | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Gate 7 — Completion | Returns `owner-accept` when risk or reach is middle or high, manual scenarios exist, or waivers/limit raises exist; otherwise `auto-merge` with affirmative proof | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Mechanical floors cannot be bypassed | Touching `capabilities/` (including declared capability deltas), `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`, or exceeding diff thresholds forces `isolated` at Gates 3 and 6 regardless of low self-ratings | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Declarative gate config and human inspection | Gate rules, floors, thresholds, and required sections live in schema-validated `govkit/config/gates.yaml` (not hardcoded in JS), and `govkit framework` (full or slice: gates, cards, rules, records, profiles) prints them readably | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Simple work | Retired named-path scenario replaced by Gates 0–7 | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Simple work small enough to do in place | Retired named-path scenario replaced by Gates 0–7 | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | Work in place turns out larger | Retired named-path scenario replaced by `One-way ratchet on new facts` and Gate 6 thresholds | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | The kit checks what was done in place | Retired named-path scenario replaced by Gate 6 `deliver-check` | proof |
| mechanical-gates-and-advance | The ratings decide which steps are done | A plan of simple work outside its item | Retired named-path scenario replaced by Gate 0 hash invalidation and intent-fit check | proof |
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
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Single transition command | `govkit advance <name>` validates, commits, evaluates Gates 0–7, auto-skips, dispatches idempotently, and prints a 1-line gate trace | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Revising Intent after Gate 0 | Editing `# Intent` scope after Gate 0 invalidates Gate 0 on next `govkit advance` and triggers targeted re-approval | proof |
| mechanical-gates-and-advance | Planning runs in two code-rendered phases | Findings stop work | Open findings surface resolution on `govkit advance` and all compatibility adapters before approval or build gates pass | proof |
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
| mechanical-gates-and-advance | The owner accepts what they can observe | Proof-only change at Gate 7 auto-merge | Gate 6 verifies affirmative current proof for every scenario and intent fit before Gate 7 auto-merges and prints diff + proof report | proof |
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
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Gate 6 returns none | Small (`<=50`L, `<=2`F), low-risk, non-protected in-context edit records `deliver-check` + affirmative proof + intent fit before Gate 7 without starting a separate reviewer | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | A plan is written | Retired scenario replaced by `Gate 3 plan review` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | A delivery is made | Retired scenario replaced by `Gate 6 delivery review` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Tasks on the simple path | Retired scenario replaced by `Gate 3 returns none` / `Gate 6 delivery review` | proof |
| mechanical-gates-and-advance | Everything written is checked at least once, and the ledger attests to it | Work done in place | Retired scenario replaced by `Gate 6 returns none` | proof |
| mechanical-gates-and-advance | The delivery passes only after mechanical checks and review against the plan | Who reviews the delivery | Gate 6 runs `deliver-check` first and selects `isolated`, `same-context`, or `none` per risk, flags, protected floor, diff thresholds, and affirmative proof + intent fit | proof |
| mechanical-gates-and-advance | After two rounds of findings the owner is asked | Every unsupervised retry counts | Plan-review, delivery-review, and execution recovery rounds are each counted separately from the owner's last answer at a stop (`STOP_AT = 2` per cycle) | proof |

> Complete criteria: the item texts and the requirements at each recorded base (mechanical-gates-and-advance draft revision); only added, changed and removed scenarios are listed above, and the inputs list every criterion.

## Execution exceptions
- none

## Actions that need a yes
- none: all edits and checks run on `change/mechanical-gates-and-advance` in this worktree with no deletes outside the branch, no external writes, no pushes, no installs, and no production or Windows changes. (`govkit/text-limits.txt` and `govkit/start-limits.txt` stage-key updates for `planning/intent` and `planning/expanded` will be put to the owner with exact measured UTF-8 byte sizes at acceptance under `kit-text` R2.)

## Not included
- Keeping the initial session as active planner/executor instead of spawning a second planner, or replacing `read_limit` with a read-only budget (covered by `unified-planner-and-fast-execution`).
- Modifying or withdrawing queued item `automatic-in-place` (kept untouched on the queue).
- Periodic strategy-triage commands (`triage-digest`, batch `follow-up apply`).
- Open `execution-safety` follow-ups `re-run-stale-task-proof-commands-directl-20261217` and `make-loop-write-list-misses-recoverable-20261217` (not listed among this item's 11 taken-up follow-ups).

## Parts affected
- `new: govkit/config/gates.yaml`, `new: govkit/bin/lib/gates-core.mjs`, `new: govkit/bin/lib/gates-config.mjs`: declarative, schema-validated gate specification object (`gates.yaml`, protected by its own floor), pure zero-I/O single verdict owner (`gates-core.mjs`) for Gates 0–7, pre-build + delivery mechanical floors, exact localized/research/execution/mixed-authorship/middle-in-context rules, one-way ratchet, affirmative scenario-to-proof + scope-exclusion check, gate trace formatting, and `Govkit-Gate:` trailer formatting/parsing, plus trusted governing-revision loader (`gates-config.mjs`) binding the trusted `gates.yaml` SHA-256 digest to every decision and reused check · used by: `advance.mjs`, `framework.mjs`, `plan.mjs`, `action-core.mjs`, `ask-composer.mjs`, `complete.mjs`, `deliver.mjs`, `deliver-core.mjs`, `hand.mjs`, `place-state.mjs`, `record-cmd.mjs`, `render.mjs`, `level.mjs`.
- `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`: render `# Gates` section from trusted `govkit/config/gates.yaml` (showing which policy revision is rendered) alongside cards, rules, records, and profiles, exposed as `govkit framework [gates|cards|rules|records|profiles]` · used by: `govkit.mjs` CLI and human owners.
- `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`: separate `## Ratings & models` from `# Intent` scope hash, bind BOTH `intent` and `ratings` digests across `section-hash.mjs`, `action-core.mjs`, and `plan-state.mjs` (preserving legacy whole-Intent approval verification), support `change.md` ratings, and refuse direct manual rating/model edits while allowing attributable `level` raises · used by: `advance.mjs`, `action.mjs`, `plan-state.mjs`.
- `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`: unify `follows()` and Gate 0 ask projection on `gates-core.mjs` + trusted `gates-config.mjs` (removing `followsBasic` duplication and keeping a temporary `WAYS` alias until cutover) · used by: `govkit` CLI across all stages.
- `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size-core.mjs`, `govkit/bin/lib/record-cmd.mjs`: add `--check` exit mode, extend `changesBetween` to cover both `govkit/text-limits.txt` and `govkit/start-limits.txt`, preserve open rejection reasons in `## Not accepted`, and retire `record-cmd.mjs:551–554` `simple` reconstruction · used by: `loop.mjs`, `complete.mjs`, `record`, `text-limits` checks.
- `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/action.mjs`: separate plan-review, delivery-review, and execution recovery round counters in `roundsSince` and wire per-cycle counts at `action.mjs:988–996, 1063` · used by: `advance.mjs`, `action.mjs`, `loop.mjs`.
- `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/hand.mjs`: retire remaining `simple`/`in-place` reviewer choice (`deliver-core.mjs:318–329`), draft template selection (`place-state.mjs:241–246`), hand-off path decisions (`hand.mjs:199–202, 1333`), and `simple` baselines (`plan-state.mjs:124–127, 191`, `deliver.mjs:35`), and verify `reviewReadiness` guard · used by: `deliver-check`, `start`, `hand`, `advance`.
- `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs`: thin I/O orchestrator for `govkit advance <name>` with trusted `gates.yaml` digest binding, idempotent commit + pre/post-dispatch recovery, `Govkit-Gate:` trailers, and hold/review/proof guards across `advance` and compatibility adapters · used by: all agents and CLI users.
- `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`: first extract existing merge/report helpers into `complete-core.mjs` (behaviour-preserving, code-design §4), then wire `complete.mjs` as a consumer of `gates-core.mjs` Gate 7 verdicts (affirmative proof, scope-exclusion fit, merge-candidate HEAD equality) · used by: `advance.mjs`, `completion`.
- `govkit/cards/planning.md`, `govkit/bin/lib/render.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`: additive-reveal `planning.md` (`Intent View` + `Expanded View`) moved together with renderer, `action.mjs` start wiring, both limit lists, and `render.test.mjs`/`text-limits.test.mjs` · used by: planning sessions.
- `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/preamble/findings-route.md`, `govkit/records/change.md`, `govkit/records/items.md`, `AGENTS.md`: gate-aligned cards/rules/preamble/templates, regenerated `AGENTS.md` LAST after `findings-route.md`, with both limit lists and `framework.test.mjs` updated in the same green boundary · used by: every agent session.
- `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/completion.md`, `govkit/docs/hand-over.md`: update maintained policy/user guidance from the four named paths to Gates 0–7, `govkit/config/gates.yaml`, `govkit advance`, and `govkit framework` · used by: human owners and maintainers.
- `capabilities/proportion.md`, `capabilities/planning.md`, `capabilities/completion.md`, `capabilities/owner-approvals.md`, `capabilities/review.md`: requirement deltas applied at completion per item spec · used by: project specification.
- `tests/govkit/` and `tests/govkit-slow/`: red-first unit and slow-lane tests inside every task's green boundary plus real non-mocked `govkit advance` CLI smoke test with mechanical cleanup proof · used by: project check suite.
- Evidence read: research questions `#380–#382`, reports `#383` (answers `#380`), `#384` (answers `#382`), `#385` (answers `#381`, each stopped at source budget), planner notes `#386` (72-plan actual non-`plans/` diff census + code seam checks) and `#387` (`git interpret-trailers` note + `capabilities/review.md` R4/R8 and `govkit/docs/` audit), `records:items/mechanical-gates-and-advance.md`, `records:research.md` (`#312`, `#341`, `#343`, `#354`, `#355`, `#369`), and all 11 taken-up follow-up records.

## What changes where

| Part | Where | What changes |
|---|---|---|
| Stateless gates | `new: govkit/config/gates.yaml`, `new: govkit/bin/lib/gates-core.mjs` | Declarative schema-validated gate config (`gates.yaml`) and pure zero-I/O evaluator (`gates-core.mjs`) for Gates 0–7, pre-build + delivery protected floors (incl. `gates.yaml` and capability deltas), Gate 6 diff thresholds (50L/2F in-context; 150L/5F worker/loop), Gate 7 `auto-merge`, one-way ratchet, trailers |
| Human inspector | `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`, `govkit/bin/govkit.mjs` | `govkit framework` (full or slice: gates, cards, rules, records, profiles) rendering `# Gates` from `gates.yaml` alongside cards, rules, records, and profiles |
| Rating hash separation | `govkit/bin/lib/section-hash.mjs`, `level.mjs`, `level-core.mjs` | Separate `ratings` hash from `# Intent` scope hash; support `change.md` ratings; enforce one-way ratchet without invalidating `# Intent` |
| Transition CLI | `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs`, `action-core.mjs`, `complete-core.mjs`, `complete.mjs` | `govkit advance <name>`: due-section validation, `Govkit-Gate:` trailers, auto-skip, idempotent dispatch, Gate 7 `auto-merge` through `complete.mjs` |
| Additive-reveal & limits | `govkit/cards/planning.md`, `render.mjs`, `text-size.mjs`, `text-limits.txt`, `start-limits.txt` | `Intent View` + `Expanded View` (delta on same-session continue) and both limit lists updated together |
| Rules, docs & follow-ups | `govkit/cards/`, `govkit/rules/`, `govkit/preamble/`, `AGENTS.md`, `govkit/docs/`, `finding-core.mjs`, `record-cmd.mjs`, `text-limits.mjs`, `text-size-core.mjs` | Separate review/execution round counting, necessity-before-escalation (in `findings.md` only), provisional task-readiness prompts, `--check`, `changesBetween`, `Not accepted`, regenerated `AGENTS.md`, updated `govkit/docs/` |

## Kit text proof

| File | Change | Sentence | Place | Why |
|---|---|---|---|---|
| `govkit/cards/planning.md` | remove | Work out with the owner what is wanted in Phase 1, then plan the chosen item | card `planning` | Retired 4-way Phase 1/2 projection under `planning` R15 (whole card rewritten strictly shorter; exact cuts measured in Task 11) |
| `govkit/cards/planning.md` | add | Intent View (before Gate 0): clarify what is wanted, draft `# Intent` with ratings, and run `govkit advance <name>`. | card `planning` | Pre-Gate-0 agent framing directive; code cannot judge intent conversation |
| `govkit/cards/planning.md` | add | Expanded View (after Gate 0, Intent locked-by-default): write `# Plan` meaning and tasks, settle open findings, and run `govkit advance <name>`. | card `planning` | Post-Gate-0 agent workflow directive; code validates hashes and gates while the card directs agent sequencing |
| `govkit/cards/plan-review.md` | remove | 8. review `level-right` · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding. | card `plan-review` | Retired named-path route phrasing under `proportion` R3 |
| `govkit/cards/plan-review.md` | add | Confirm the three ratings and provisional task-readiness signals (`>5` steps, `>4` files, `~60k` tokens as review prompts); an under-rated dimension is a finding. | card `plan-review` | Reviewer judgment prompt that cannot live in code because signals are provisional, not hard caps (mechanical floors live in `gates.yaml`) |
| `govkit/cards/delivery-review.md` | remove | 5. review `stays-within-plan` · The owner approved the item of simple work, and was shown no parts and no tasks: the planner wrote those after the yes, and no one reviewed them. Read the result against the item, then against the planner's tasks and Parts affected. Did the result stay within what the item says changes, and clear of what it lists as not included? A result that goes outside the item is a finding, also where a task asked for it. | card `delivery-review` | Retired `simple` path wording under `review` R1 |
| `govkit/cards/delivery-review.md` | add | When Gate 3 returned `none`, judge whether the delivery stays within `# Intent` and clear of `Not included` in `change.md`. | card `delivery-review` | Semantic scope-fit judgment for reviewers when no plan review ran; complements mechanical write-boundary checks |
| `govkit/cards/completion.md` | remove | 4. act `merge-on-yes` · Take the route `accepted` with no owner words. | card `completion` | Retired `simple` route phrasing under `completion` R1 |
| `govkit/cards/completion.md` | add | Run `govkit advance <name>` at Gate 7; when `owner-accept` is due, present the ask and record the owner's words. | card `completion` | Directs agent hand-off to `govkit advance` without duplicating command-owned merge/report mechanics |
| `govkit/rules/ratings.md` | remove | Mark in-place at Phase 1 end only with all ratings low: wording or a setting value in one or two safe-listed files, no code or requirement change, and one look or command shows it right. | rule `ratings` | Retired `in-place` path under `proportion` R2–R3 |
| `govkit/rules/ratings.md` | add | Rate risk middle or high when changing agent-facing instructions, review/approval sequencing, or core gates. | rule `ratings` | Human/agent stakes anchor that code cannot infer (floors and ratchet live in `gates.yaml` and `level.mjs`, not repeated here) |
| `govkit/rules/always.md` | remove | - **Done in place:** approved wording or setting edit on the safe list, no requirement change. Intake edits only after the kit marks it in place. | rule `always` (regenerated into `AGENTS.md`) | Retired four named paths under `proportion` R3 |
| `govkit/rules/always.md` | add | Gates 0–7 in `govkit/config/gates.yaml` govern stops: the owner stops only at due Gates 0, 2, 4, or 7; advance work with `govkit advance <name>`. | rule `always` (regenerated into `AGENTS.md`) | Always-on workflow entry point loaded before any command runs |
| `govkit/rules/findings.md` | remove | - **Tasks:** amend in planning; stop for the owner if the simple path bars amendment. | rule `findings` | Retired `simple` path reference under `proportion` R3 |
| `govkit/rules/findings.md` | add | Before escalating a finding into separate work, distinguish observed failure, unavoidable safety constraint, and prediction, and try local correction, re-slicing, in-scope replanning, or deferral first (preserving genuine preventive safety stops). | rule `findings` | Escalation judgment rule that code cannot enforce (mechanical round counters live in `finding-core.mjs`, not repeated here) |
| `govkit/rules/follow-ups.md` | add | Before filing separate work from a finding, apply the necessity check in `govkit rule findings`. | rule `follow-ups` | Single cross-reference avoiding prose duplication between `findings.md` and `follow-ups.md` |
| `govkit/records/change.md` | remove | > Rule `ratings`; Phase 1 ratings stay `(first guess)` until made firm from Parts affected. | template `records/change.md` | Replace Phase 1 wording with Gate 0 wording under `proportion` R2 |
| `govkit/records/change.md` | add | > Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until made firm from Parts affected. | template `records/change.md` | Inline template hint read while drafting `change.md` (ratchet enforced by `level.mjs`, not repeated here) |
| `govkit/records/change.md` | remove | > Where: `a worker`, or `here: <reason>`. | template `records/change.md` | Stale `Where here` phrasing cleaned up under `stale-texts-after-levels-the-where-here-20261207` |
| `govkit/records/change.md` | add | > Where: `a worker`, `loop`, or `in-context: <reason>` (per Gate 5). | template `records/change.md` | Inline template hint aligning `Where:` values with Gate 5 execution routing |
| `govkit/records/items.md` | remove | > For simple or in-place work, say briefly why this is enough. | template `records/items.md` | Retired `simple`/`in-place` wording under `proportion` R3 |
| `govkit/records/items.md` | add | > For low-risk localized work, state briefly why proofs cover every scenario. | template `records/items.md` | Inline template hint for proof-only items |
| `govkit/preamble/findings-route.md` | remove | An open finding stops work at the next non-review step, before any approval or write. Take no route other than `findings` while a line is open. | preamble `findings-route` | Align with `govkit advance` while preserving the stop across every compatibility adapter |
| `govkit/preamble/findings-route.md` | add | An open finding stops work before any approval, build, or write on `govkit advance` and every route until resolved. | preamble `findings-route` | Shared preamble enforcing the all-write findings stop across `advance` and legacy routes |

## Research relied on
- `#380` / `#383` (Question 1 / Report 1; stopped at source budget): mapped principal named-path callers (`plan.mjs`, `ask-composer.mjs` `followsBasic`, `level.mjs`, `action.mjs`, `complete.mjs`, `render.mjs`), `section-hash.mjs` / `change-artifact.mjs` APIs, `git interpret-trailers`, and all 11 taken-up follow-ups.
- `#381` / `#385` (Question 2 / Report 2; stopped at source budget): 35-plan retrospective ledger census (explicitly noting review-exposure confounding prevents statistical proof of incremental rating signal), `slim-ceremony-and-triage` round trace (entries 6, 17, 20), and incident analysis from `#312`, `#341`, `#343`, `#354`, `#355`.
- `#382` / `#384` (Question 3 / Report 3; stopped at source budget): mapped `planning.md` 4-way projection (`12,576` B), kit-text files, capability conflicts, and test pins.
- `#386` (Planner note 1): measured actual non-`plans/` git diff lines and files across all 72 accepted plans (`<=50`L 1/8, `51–150`L 2/8, `151–400`L 8/16, `401+`L 36/40; `<=5`F 3/15, `6–10`F 5/10, `11+`F 39/47) and verified `deliver.mjs:reviewReadiness`, `text-size-core.mjs:changesBetween`, and `record-cmd.mjs:417`.
- `#387` (Planner note 2): brief outside-practice note on `git interpret-trailers` conventions (treating trailer non-authority as project policy rather than an unverified external claim) plus exact `capabilities/review.md` R4/R8 and `govkit/docs/` path audit.

## Tasks

### Tests
- Trusted governing `govkit/config/gates.yaml` loader (`gates-config.mjs`, digest-bound, ignoring weaker branch edits and failing closed on invalid active config) and single pure verdict owner (`gates-core.mjs`: Gates 0–7, exact `localized`/`research`/`execution`/`mixed-authorship`/`middle-in-context` rules, pre-build + delivery floors incl. `gates.yaml` and capability deltas, affirmative scenario-to-proof + scope-exclusion evidence, item-with-no-scenarios, Gate 7 `auto-merge` vs `owner-accept`, one-way ratchet incl. post-escalation shrink, trailers) · risk of silent unauthorized merge, branch policy weakening, or duplicated verdicts · pure in-process tests in `tests/govkit/gates-core.test.mjs` + `code-boundaries.test.mjs` · Task 1
- Rating-section hash separation from `# Intent` scope hash bound across `section-hash.mjs`, `action-core.mjs`, `plan-state.mjs`, and `level.mjs` (refusing direct manual rating/model edits after check/approval while allowing attributable `level` raises and preserving legacy whole-Intent approvals) · risk of spurious Gate 0 invalidation or silent rating tampering · in-process tests in `tests/govkit/section-hash.test.mjs` · Task 2
- Observable agreement between `follows()` and Gate 0 `intentShown` gate trace under trusted `gates.yaml` · risk of ask/decision drift · in-process tests in `tests/govkit/plan.test.mjs` · Task 3
- `text-limits.mjs --check` non-zero exit and `changesBetween` covering both `text-limits.txt` and `start-limits.txt` · risk of silent limit failures · in-process tests in `tests/govkit/text-limits.test.mjs` · Task 4
- `Not accepted` rejection text preservation and retired `record-cmd.mjs:551-554` `simple` path reconstruction · risk of dropped rejection reasons · in-process tests in `tests/govkit/record.test.mjs` · Task 5
- Separate plan-review, delivery-review, and execution recovery round counters through `finding-core.mjs` and `action.mjs:988-996, 1063` (interleaved cycles, 3rd retry in each, duplicate attempts, applicable-only reset) · risk of premature 3-round stop on first delivery review · slow-lane tests in `tests/govkit-slow/action-corrections.test.mjs` · Task 6
- Cutover of reviewer choice (`deliver-core.mjs:318-329`), baseline (`deliver.mjs:35`), draft template (`place-state.mjs:241-246`), and hand-off (`hand.mjs:199-202, 1333`) to `gates-core.mjs` + `reviewReadiness` guard and agreement across `next`/`start`/`hand`/`record` (incl. hold, planner ownership, pre-approval commit) · risk of divergent legacy path decisions · slow-lane tests in `tests/govkit-slow/deliver.test.mjs` · Task 7
- Behaviour-preserving extraction of existing merge/report helpers into `complete-core.mjs` · risk of regression before Gate 7 wiring · in-process tests in `tests/govkit/complete-times.test.mjs` · Task 8
- Gate 7 `auto-merge` in `complete.mjs` consuming `gates-core.mjs` verdicts (affirmative proof, excluded change inside allowed file, item with zero requirement scenarios, missing/stale/human-only proof, changed merge-candidate HEAD, open finding block) · risk of unsafe auto-merge · slow-lane tests in `tests/govkit-slow/complete-merge.test.mjs`, `delivery-gates.test.mjs`, `open.test.mjs` · Task 9
- `govkit advance <name>` orchestrator consuming trusted `gates-config.mjs` + `gates-core.mjs` + wired `complete.mjs` (weaker branch policy ignored, invalid config fail-closed, trailers, auto-skip, hold/review/proof non-bypass, idempotent restart before AND after dispatch, plus real non-mocked CLI smoke run in a temp git repo with mechanical cleanup proof — needed because only a real repo proves real git commit + `git interpret-trailers` + merge lifecycle) · risk of broken orchestration or double-dispatch · integration tests in `tests/govkit/advance.test.mjs` and `tests/govkit/check-route.test.mjs` · Task 10
- Additive-reveal `planning.md`, `render.mjs`, `action.mjs`, `text-size.mjs`, both limit lists, and direct render/start/limit tests moved together in one green boundary · risk of broken card rendering or `--check` failure · tests in `tests/govkit/render.test.mjs`, `inputs.test.mjs`, `text-limits.test.mjs`, `tests/govkit-slow/action-intent.test.mjs` · Task 11
- Gate-aligned cards/rules/preamble, regenerated `AGENTS.md` last, both limit lists, and `framework.test.mjs` updated in one green boundary · risk of stale static rules or framework/limit failure · tests in `tests/govkit/framework.test.mjs` and `text-limits.test.mjs` · Task 12
- Gate-aligned templates, removed temporary `WAYS` alias, ratcheted `text-limits.txt` + `start-limits.txt`, and `hand-packets` alignment · risk of template/packet drift · tests in `tests/govkit/text-limits.test.mjs` and `tests/govkit-slow/hand-packets.test.mjs` · Task 13
- Human-readable `govkit framework [gates|cards|rules|records|profiles]` rendering `# Gates` from trusted `gates.yaml` (showing which policy revision is rendered) · risk of missing or misleading policy inspection · in-process tests in `tests/govkit/framework.test.mjs` · Task 14

### Documentation
- `AGENTS.md` · every agent session in this repository · project agent rules & regenerated managed static block · replace 4 named paths with Gates 0–7, `govkit/config/gates.yaml`, `govkit advance`, and clean stale capability count · Task 12
- `govkit/docs/ratings-policy.md` · owners and maintainers · ratings & gate policy guide · replace 4 named paths with Gates 0–7, `govkit/config/gates.yaml`, protected floors, one-way ratchet, and concrete risk anchors · Task 15
- `govkit/docs/action-command.md` · CLI users and maintainers · command reference · document `govkit advance <name>`, `govkit framework`, and compatibility adapters · Task 15
- `govkit/docs/completion.md` · owners and maintainers · completion guide · document Gate 7 `auto-merge` (low risk + low reach + affirmative proof + scope fit) vs `owner-accept` · Task 15
- `govkit/docs/hand-over.md` · maintainers · hand-over & review guide · align Gate 3/6 isolated review dispatch and additive-reveal planning hand-over · Task 15

### 1. Create declarative `govkit/config/gates.yaml`, trusted loader `gates-config.mjs`, and single pure verdict owner `gates-core.mjs`
Realizes: A rating follows the facts; The ratings decide which steps are done; Every path leaves the same trace; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; Everything written is checked at least once, and the ledger attests to it; The delivery passes only after mechanical checks and review against the plan
Write: `new: govkit/config/gates.yaml`, `new: govkit/bin/lib/gates-core.mjs`, `new: govkit/bin/lib/gates-config.mjs`, `new: tests/govkit/gates-core.test.mjs`
Read: `govkit/config/model-roles.yaml`, `govkit/bin/lib/yaml.mjs`, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/code-boundaries.test.mjs`
Verify: command
Actions: none
- 1.1 `new: tests/govkit/gates-core.test.mjs`: write red-first unit tests for `gates.yaml` schema validation (fail-closed on invalid config), trusted governing-revision loading with SHA-256 digest binding (ignoring weaker branch edits and invalidating prior checked/reused results when a valid trusted policy changes), single executable verdict table for Gates 0–7 (exact `localized` <=5 files & <=3 tasks; Gate 1 `inline` <=3 files & `min(risk,openness)===low` vs `worker`; Gate 5 `in-context` when `taskCount===1 && fileCount<=2 && risk==='low' && verify==='command' && !protected`, `worker` for 1-2 tasks, `loop` for >=3 tasks; mixed authorship -> `isolated` even below 50L/2F; middle-risk in-context -> `isolated`), pre-build + delivery protected floors (incl. `gates.yaml` and declared capability deltas), attributable scenario-to-proof + explicit scope-exclusion evidence binding (failing closed on missing/stale/unknown/human-only proof, waiver veto, limit-raise veto, excluded edit inside an allowed file, and fallback project+task proof when an item has zero requirement scenarios), Gate 7 `auto-merge` (`risk: low` + `reach: low`) vs `owner-accept`, monotonic ratchet (incl. post-escalation shrink), and `Govkit-Gate:` trailer format/parse.
- 1.2 `new: govkit/config/gates.yaml`: declare Gates 0–7, protected surface prefixes (including `govkit/config/gates.yaml`), exact localized/research/execution/diff thresholds, required sections/records, one-way ratchet rules, and Gate 7 `auto-merge` policy in human-readable YAML.
- 1.3 `new: govkit/bin/lib/gates-core.mjs`: implement pure zero-I/O `parseGatesConfig(doc)`, `evaluateGates(snapshot, config)`, `protectedSurfaceTouched(paths, capabilityDeltas, config)`, `effectiveRatchet(history, current)`, `formatGateTrace(verdicts)`, `formatGateTrailer(entry)`, and `parseGateTrailers(trailers)`.
- 1.4 `new: govkit/bin/lib/gates-config.mjs`: implement thin loader reading `govkit/config/gates.yaml` from the trusted governing kit/default revision, computing its SHA-256 digest, and failing closed on invalid active config.
Proof: `node --test tests/govkit/gates-core.test.mjs tests/govkit/code-boundaries.test.mjs` passes (verified red before 1.3, green after).
Where: a worker
Profile: strong-executor: defines the trusted declarative gates.yaml schema, fail-closed loader, single verdict decision table, and affirmative proof/scope contract

### 2. Separate rating hash from `# Intent` scope hash and bind both across all approval consumers
Realizes: A rating follows the facts; Planning runs in two code-rendered phases
Write: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/level.mjs`, `tests/govkit/section-hash.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/change-artifact.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 2.1 `tests/govkit/section-hash.test.mjs`: add red-first tests proving `## Ratings & models` hashes separately from `# Intent` scope, direct manual rating/model edits after check or approval are refused on `route`, attributable `level` raises succeed without re-asking, legacy whole-Intent approvals (like entry 3) remain valid, and simultaneous scope drift or agent downgrades without `--owner` words are rejected.
- 2.2 `govkit/bin/lib/section-hash.mjs`: hash `# Intent` excluding `## Ratings & models`, return `ratings` digest separately, and compare `ratings` in `diffSectionHashes`.
- 2.3 `govkit/bin/lib/action-core.mjs`: bind `ratings` alongside `intent` in `checkedSectionsFor` (`action-core.mjs:324-339`) while accepting legacy whole-Intent digests on prior ledger entries.
- 2.4 `govkit/bin/lib/plan-state.mjs`: verify persisted approval checks against split `intent` + `ratings` digests (preserving legacy whole-Intent entries) while keeping `simpleOnBranch` as a temporary compatibility export until Task 11 removes its last caller.
- 2.5 `govkit/bin/lib/level-core.mjs`: read and rewrite `Risk:` / `Openness:` / `Reach:` inside `change.md` (`## Ratings & models`) as well as legacy `plan.md`.
- 2.6 `govkit/bin/lib/level.mjs`: enforce the one-way post-Gate-0 ratchet with ledger-recorded attributable raises (`--why`) and owner-word overrides (`--owner`), never trusting trailers alone as authority.
Proof: `node --test tests/govkit/section-hash.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns cryptographic section-hash boundary and approval-consumer verification across legacy and split digests

### 3. Align `plan.mjs` and `ask-composer.mjs` on trusted `gates.yaml` decisions
Realizes: A rating follows the facts; The ratings decide which steps are done; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `govkit/bin/lib/render.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 3.1 `tests/govkit/plan.test.mjs`: add red-first tests asserting observable public agreement between `follows(plan, gatesConfig)` and Gate 0 `intentShown` (projected gate trace, protected floors, low/low auto-merge vs owner-accept) when passed a parsed `gatesConfig` snapshot (zero I/O imports in `plan.mjs` and `ask-composer.mjs`).
- 3.2 `govkit/bin/lib/plan.mjs`: accept optional parsed `gatesConfig` in `follows(plan, gatesConfig)` delegating purely to `gates-core.mjs` (never importing `gates-config.mjs`, preserving `code-boundaries.test.mjs`), keeping temporary `WAYS` export until Task 13 cutover.
- 3.3 `govkit/bin/lib/ask-composer.mjs`: remove duplicated `followsBasic`, accept `gatesConfig` from outer I/O callers, compute Gate 0 projected gate trace via `gates-core.mjs`, and preserve `owner-approvals` R1/R10 hold semantics.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: straightforward alignment of two callers to trusted gates-core verdicts with direct public-behaviour tests

### 4. Add `text-limits --check` and extend `changesBetween` to both limit lists
Realizes: Every path leaves the same trace
Write: `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size-core.mjs`, `tests/govkit/text-limits.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 4.1 `tests/govkit/text-limits.test.mjs`: add red-first tests proving `text-limits.mjs --check` exits non-zero on over/under/missing/stale limits and `changesBetween` detects changes in both `govkit/text-limits.txt` and `govkit/start-limits.txt`.
- 4.2 `govkit/bin/text-limits.mjs`: add `--check` flag exiting non-zero when `!isClean(compared)`.
- 4.3 `govkit/bin/lib/text-size-core.mjs`: extend `changesBetween` to inspect both `LIST_PATH` and `START_LIST_FILE`.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: localized CLI flag and pure helper fix with direct red-first unit tests

### 5. Preserve `Not accepted` rejection text and retire `record-cmd.mjs` `simple` reconstruction
Realizes: The owner accepts what they can observe; Every path leaves the same trace
Write: `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 5.1 `tests/govkit/record.test.mjs`: add red-first tests proving completion `not accepted` preserves open rejection reasons instead of prefilling `## Not accepted` with `none`, and proving `record-cmd` matches `gates-core.mjs` on protected low ratings and clean small in-context work.
- 5.2 `govkit/bin/lib/record-cmd.mjs`: stop prefilling `## Not accepted` with `none` unconditionally and replace `simple` path reconstruction (`record-cmd.mjs:551-554`) with `gates-core.mjs`.
Proof: `node --test tests/govkit/record.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: single-module fix with direct red-first unit proof

### 6. Separate plan-review, delivery-review, and execution recovery round counters through `finding-core.mjs` and `action.mjs`
Realizes: After two rounds of findings the owner is asked
Write: `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit-slow/action-corrections.test.mjs`
Read: `govkit/bin/lib/ledger-state.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 6.1 `tests/govkit-slow/action-corrections.test.mjs`: add red-first tests through actual routes proving interleaved plan-review, delivery-review, and execution recovery cycles count separately (first delivery review is round 1), a 3rd retry in each stops for the owner, duplicate attempts do not double-count, and an owner answer resets only the applicable cycle counter.
- 6.2 `govkit/bin/lib/finding-core.mjs`: count plan-review, delivery-review, and execution recovery rounds separately in `roundsSince` while keeping `STOP_AT = 2` per cycle.
- 6.3 `govkit/bin/lib/action.mjs`: wire per-cycle round counting at `action.mjs:988-996, 1063` while staying under `code-limits.txt`.
Proof: `node --test tests/govkit-slow/action-corrections.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: well-specified round-counter separation with direct route-level slow-lane proof

### 7. Cut over reviewer choice, draft selection, and hand-off consumers (`deliver-core`, `deliver`, `place-state`, `hand`) and prove `reviewReadiness`
Realizes: Everything written is checked at least once, and the ledger attests to it; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/bin/lib/deliver-core.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/place-state.mjs`, `govkit/bin/lib/hand.mjs`, `tests/govkit-slow/deliver.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 7.1 `tests/govkit-slow/deliver.test.mjs`: add red-first tests proving `reviewReadiness` rejects running or non-current checks, a valid trusted `gates.yaml` policy change invalidates prior reused check results, reviewer choice follows trusted `gates.yaml` (protected low ratings -> `isolated`, clean small in-context -> `none`, worker within 150L/5F -> `same-context`), and `deliver`/`hand`/`place-state`/`record` agree while preserving hold (`owner-approvals` R10), planner ownership (`sessions`), and pre-approval commit guards (`execution` R5).
- 7.2 `govkit/bin/lib/deliver-core.mjs`: replace legacy `in-place` exemption, own-task fresh-review rule, and old line limit (`deliver-core.mjs:318-329`) with `gates-core.mjs` Gate 6 verdicts.
- 7.3 `govkit/bin/lib/deliver.mjs`: retire `simple` baseline derivation (`deliver.mjs:35`) and bind trusted `gates.yaml` digest to reused check evidence.
- 7.4 `govkit/bin/lib/place-state.mjs`: replace `simple` task template selection (`place-state.mjs:241-246`) with gate-driven template selection.
- 7.5 `govkit/bin/lib/hand.mjs`: replace legacy path decisions (`hand.mjs:199-202, 1333`) with `gates-core.mjs` verdicts.
Proof: `node --test tests/govkit-slow/deliver.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: strong-executor: coordinates reviewer-choice, digest-bound evidence reuse, and hand-off cutover across four core adapters

### 8. Behaviour-preserving extraction of merge/report helpers into `complete-core.mjs`
Realizes: A change reaches the default branch only on the owner's yes
Write: `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/complete-times.test.mjs`
Read: `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 8.1 `govkit/bin/lib/complete-core.mjs`: extract existing pure completion report and merge-preflight formatting helpers from `complete.mjs` with zero behaviour change (code-design §§4, 6).
- 8.2 `govkit/bin/lib/complete.mjs`: call the extracted `complete-core.mjs` helpers so `complete.mjs` has headroom under `code-limits.txt`.
- 8.3 `tests/govkit/complete-times.test.mjs`: verify existing completion timing and formatting behaviour stays green unchanged.
Proof: `node --test tests/govkit/complete-times.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: pure behaviour-preserving refactor prior to Gate 7 wiring

### 9. Wire `complete.mjs` as Gate 7 `auto-merge` consumer of `gates-core.mjs` verdicts
Realizes: A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/bin/lib/complete.mjs`, `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/open.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 9.1 `tests/govkit-slow/complete-merge.test.mjs`: add red-first completion tests proving Gate 7 `auto-merge` succeeds only on `gates-core.mjs` verdict (low risk + low reach + affirmative current proof + scope fit + merge-candidate HEAD equality) and fails closed on missing/stale/human-only scenarios, an excluded change inside an allowed file, an item with zero requirement scenarios lacking project/task proof, changed merge candidate, or open findings.
- 9.2 `tests/govkit-slow/delivery-gates.test.mjs`: add red-first assertions for Gate 6/7 affirmative proof and mechanical floors.
- 9.3 `tests/govkit-slow/open.test.mjs`: add red-first assertions for Gate 7 `auto-merge` vs `owner-accept` and hold preservation.
- 9.4 `govkit/bin/lib/complete.mjs`: consume `gates-core.mjs` Gate 7 verdict (using trusted `gates-config.mjs` digest) for `auto-merge` vs `owner-accept`, reusing merge, project-check, requirement-delta application, and HEAD equality safety and printing diff + proof report + cost.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/delivery-gates.test.mjs tests/govkit-slow/open.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns final merge-gate safety consuming single-owner Gate 7 verdicts

### 10. Implement `govkit advance <name>` orchestrator, trailers, idempotent dispatch, and real-git CLI smoke test
Realizes: The ratings decide which steps are done; Every path leaves the same trace; Planning runs in two code-rendered phases; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Write: `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/action-core.mjs`, `govkit/bin/lib/action.mjs`, `new: tests/govkit/advance.test.mjs`, `tests/govkit/check-route.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 10.1 `new: tests/govkit/advance.test.mjs`: write red-first tests covering `govkit advance <name>` (trusted `gates.yaml` passed into `followsOf`/asks, weaker branch edit ignored, valid trusted policy change invalidating prior checked/reused results, fail-closed on invalid config, manual rating/model tampering refused across `advance` and `route`, `Govkit-Gate:` trailers, auto-skip, `# Intent` scope invalidation, protected floor, late diff expansion, open-finding block across `advance` and compatibility routes, hold/review/proof non-bypass, idempotent restart both before dispatch AND after dispatch, cross-command agreement across `next`/`start`/`hand`/`record`/`advance`) plus one real non-mocked `node govkit/bin/govkit.mjs advance` CLI smoke run in a temp git repo (proving real `git commit`, `git interpret-trailers`, and merge lifecycle) with mechanical assertion that the temp repo is removed on exit.
- 10.2 `tests/govkit/check-route.test.mjs`: add red-first compatibility-route assertions matching gate-backed routing, trusted policy change invalidation, and rating-tampering refusal.
- 10.3 `govkit/bin/lib/action-core.mjs`: align `nextDecision`, `followsOf`, and `routeDue` to accept trusted `gatesConfig` and delegate to `gates-core.mjs`.
- 10.4 `govkit/bin/lib/action.mjs`: load trusted `gatesConfig` at the I/O boundary and pass it into `followsOf`, `ask-composer`, and route checks (`action.mjs:957-962, 1053, 1079, 1364`).
- 10.5 `new: govkit/bin/lib/advance.mjs`: implement `advance(ctx, name, opts)` loading trusted `gates-config.mjs` (binding policy digest), evaluating `gates-core.mjs`, coordinating `hand.mjs`, `loop.mjs`, and `complete.mjs`, validating due sections, writing `Govkit-Gate:` trailers, recovering idempotently before/after dispatch, and printing the 1-line gate trace.
- 10.6 `govkit/bin/govkit.mjs`: wire `govkit advance <name> [--owner "<words>"] [--check]` into CLI dispatch and usage help.
Proof: `node --test tests/govkit/advance.test.mjs tests/govkit/check-route.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns transition orchestration, pre/post-dispatch idempotence, and real-git smoke verification

### 11. Rewrite `planning.md` as additive-reveal card together with `render.mjs`, `action.mjs`, both limit lists, and direct tests
Realizes: Planning runs in two code-rendered phases; Every path leaves the same trace
Write: `govkit/cards/planning.md`, `govkit/bin/lib/render.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/render.test.mjs`, `tests/govkit/inputs.test.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/framework.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/place-state.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 11.1 `tests/govkit/render.test.mjs`: update red-first view tests for additive-reveal `Intent View`, `Expanded View`, same-session delta, and fresh-session combined view.
- 11.2 `tests/govkit/text-limits.test.mjs`: update red-first stage-key assertions from the 4 legacy planning keys to `planning/intent` and `planning/expanded` across both limit lists.
- 11.3 `tests/govkit/framework.test.mjs`: update red-first planning-card step/condition/route assertions ahead of the `planning.md` rewrite.
- 11.4 `tests/govkit/inputs.test.mjs`: update red-first planning start-input assertions for additive-reveal views.
- 11.5 `tests/govkit-slow/action-intent.test.mjs`: update red-first intent/Gate 0 start assertions for 1-line projected gate trace and additive-reveal views.
- 11.6 `govkit/cards/planning.md`: replace the 4-way projected card with the compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent locked-by-default) using `govkit advance <name>`, strictly below 12,576 bytes and documenting retained vs removed sentences in the worker's evidence.
- 11.7 `govkit/bin/lib/render.mjs`: replace 4-way `projectPlanning` with additive-reveal `Intent View` and `Expanded View` (`--view intent|expanded`, `--delta`).
- 11.8 `govkit/bin/render.mjs`: wire `--view` and `--delta` CLI flags under `code-limits.txt`.
- 11.9 `govkit/bin/lib/action.mjs`: wire `start planning` and `next` to additive-reveal views and remove remaining `simpleOnBranch` usage (`action.mjs:39, 1629`) under `code-limits.txt`.
- 11.10 `govkit/bin/lib/plan-state.mjs`: remove temporary `simpleOnBranch` export now that `deliver.mjs` and `action.mjs` no longer use it.
- 11.11 `govkit/bin/lib/text-size.mjs`: measure `planning/intent` and `planning/expanded` for both `text-limits.txt` and `start-limits.txt`.
- 11.12 `govkit/text-limits.txt`: update planning stage keys and lower with `node govkit/bin/text-limits.mjs --lower`.
- 11.13 `govkit/start-limits.txt`: update planning start-limit keys so `node govkit/bin/text-limits.mjs --check` exits 0 immediately.
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/inputs.test.mjs tests/govkit/text-limits.test.mjs tests/govkit/framework.test.mjs tests/govkit-slow/action-intent.test.mjs` passes and text-limits --check exits 0 with planning.md under 12,576 bytes.
Where: a worker
Profile: high.planner: authors final additive-reveal planning.md wording alongside its renderer, both limit lists, and direct tests in one green boundary

### 12. Update review/completion cards, kit rules, preamble, regenerate `AGENTS.md` last, and keep both limit lists and `framework.test.mjs` green
Realizes: A rating follows the facts; The ratings decide which steps are done; Planning runs in two code-rendered phases; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; Everything written is checked at least once, and the ledger attests to it
Write: `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/preamble/findings-route.md`, `AGENTS.md`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit/framework.test.mjs`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/render.mjs`, `govkit/bin/text-limits.mjs`
Verify: command
Actions: none
- 12.1 `tests/govkit/framework.test.mjs`: update red-first review/completion card assertions ahead of card edits.
- 12.2 `govkit/cards/plan-review.md`: align with Gate 3 and provisional task-readiness prompts without repeating `gates.yaml` floors.
- 12.3 `govkit/cards/delivery-review.md`: align with Gate 6 scope-fit judgment against `change.md` when Gate 3 returned `none`.
- 12.4 `govkit/cards/completion.md`: direct agent hand-off to `govkit advance` at Gate 7 without duplicating command-owned merge/report mechanics.
- 12.5 `govkit/rules/ratings.md`: add concrete middle/high stakes anchors without repeating enforced floors/ratchet.
- 12.6 `govkit/rules/always.md`: replace four named paths with Gates 0–7 in `govkit/config/gates.yaml` and `govkit advance`.
- 12.7 `govkit/rules/findings.md`: state necessity-before-escalation judgment rule without repeating mechanical round counters.
- 12.8 `govkit/rules/follow-ups.md`: add concise cross-reference to `govkit rule findings` (zero duplication).
- 12.9 `govkit/preamble/findings-route.md`: align open-finding stop wording across both `govkit advance` and every compatibility route BEFORE regenerating `AGENTS.md`.
- 12.10 `AGENTS.md`: regenerate the managed static block LAST via `node govkit/bin/render.mjs --static`, update the `end with route` line to `govkit advance`, and clean stale capability-count text.
- 12.11 `govkit/text-limits.txt`: lower after cuts so `--check` exits 0 immediately.
- 12.12 `govkit/start-limits.txt`: lower after cuts so `--check` exits 0 immediately.
Proof: `node --test tests/govkit/framework.test.mjs tests/govkit/text-limits.test.mjs` passes and text-limits --check exits 0.
Where: a worker
Profile: high.planner: authors final wording of cards, rules, preamble, and regenerated AGENTS.md while keeping both limit lists and framework tests green

### 13. Update templates, remove temporary `WAYS` export, ratchet both limit lists, and align `hand-packets`
Realizes: A rating follows the facts; Every path leaves the same trace; Planning runs in two code-rendered phases
Write: `govkit/records/change.md`, `govkit/records/items.md`, `govkit/bin/lib/plan.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit-slow/hand-packets.test.mjs`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
Verify: command
Actions: none
- 13.1 `tests/govkit-slow/hand-packets.test.mjs`: update red-first packet expectations ahead of template and `WAYS` cleanup.
- 13.2 `govkit/records/change.md`: replace Phase 1 wording with pre-Gate-0 wording while preserving existing `Where: a worker | here: <reason>` grammar so `action-core.mjs`, `hand-core.mjs`, and `loop.mjs` never dispatch planner-only tasks to a worker.
- 13.3 `govkit/records/items.md`: replace `simple or in-place` wording with low-risk localized proof-only guidance.
- 13.4 `govkit/bin/lib/plan.mjs`: remove the temporary `WAYS` compatibility export now that all callers use `gates-core.mjs`.
- 13.5 `govkit/text-limits.txt`: run `node govkit/bin/text-limits.mjs --lower` and confirm zero unapproved file raises.
- 13.6 `govkit/start-limits.txt`: confirm start-limit entries pass `node govkit/bin/text-limits.mjs --check`.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit-slow/hand-packets.test.mjs` passes and text-limits --check exits 0.
Where: a worker
Profile: high.planner: finalizes template wording, removes legacy WAYS export, and verifies final byte ratchets across both limit lists

### 14. Expose human-readable `govkit framework [gates|cards|rules|records|profiles]` inspector
Realizes: The ratings decide which steps are done; Every path leaves the same trace
Write: `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/framework.test.mjs`
Read: `govkit/config/gates.yaml`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/gates-config.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 14.1 `tests/govkit/framework.test.mjs`: add red-first tests proving `assemble()` renders `# Gates` from trusted `govkit/config/gates.yaml` (showing which policy revision is rendered) and `govkit framework [gates|cards|rules|records|profiles]` prints the full kit or the requested slice readably.
- 14.2 `govkit/bin/lib/framework-core.mjs`: add pure `gateSections(gatesConfig, revisionLabel)` formatter rendering Gates 0–7, floors, thresholds, and recordkeeping rules as readable Markdown under `# Gates`.
- 14.3 `govkit/bin/lib/framework.mjs`: load trusted `gates-config.mjs`, include `# Gates` in `assemble(root)`, and support slice selection (`gates`, `cards`, `rules`, `records`, `profiles`).
- 14.4 `govkit/bin/govkit.mjs`: wire `govkit framework [gates|cards|rules|records|profiles]` into CLI dispatch and usage help.
Proof: `node --test tests/govkit/framework.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: extends existing framework assembler with a pure # Gates formatter and CLI command

### 15. Update maintained policy and user guidance under `govkit/docs/` against actual CLI commands
Realizes: A rating follows the facts; The ratings decide which steps are done; Planning runs in two code-rendered phases; A change reaches the default branch only on the owner's yes
Write: `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/completion.md`, `govkit/docs/hand-over.md`
Read: `govkit/rules/ratings.md`, `govkit/config/gates.yaml`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/docs/placement.md`
Verify: structural
Actions: none
- 15.1 `govkit/docs/ratings-policy.md`: replace the four named paths with Gates 0–7, `govkit/config/gates.yaml`, protected-surface floors, concrete middle/high anchors, and the one-way post-Gate-0 ratchet.
- 15.2 `govkit/docs/action-command.md`: document `govkit advance <name>`, `govkit framework`, `Govkit-Gate:` trailers, and compatibility adapters, verified against `node govkit/bin/govkit.mjs --help`.
- 15.3 `govkit/docs/completion.md`: document Gate 7 `auto-merge` (low risk + low reach + affirmative proof + scope fit) vs `owner-accept`.
- 15.4 `govkit/docs/hand-over.md`: align Gate 3/6 isolated review dispatch and additive-reveal planning hand-over.
Proof: `node govkit/bin/govkit.mjs framework gates` prints Gates 0-7 matching the four updated guides and no maintained doc prescribes the retired four named paths.
Where: a worker
Profile: medium.planner: authors final owner/maintainer policy and user documentation per AGENTS.md wording rule

# Delivery

## Diff summary
- `- AGENTS.md: +6 -12`
- `- govkit/bin/govkit.mjs: +14 -8`
- `- govkit/bin/lib/action-core.mjs: +46 -19`
- `- govkit/bin/lib/action.mjs: +81 -47`
- `- govkit/bin/lib/advance.mjs: +322 -0`
- `- govkit/bin/lib/ask-composer.mjs: +25 -15`
- `- govkit/bin/lib/complete-core.mjs: +32 -1`
- `- govkit/bin/lib/complete.mjs: +113 -34`
- `- govkit/bin/lib/deliver-core.mjs: +65 -14`
- `- govkit/bin/lib/deliver.mjs: +29 -24`
- `- govkit/bin/lib/finding-core.mjs: +23 -13`
- `- govkit/bin/lib/framework-core.mjs: +32 -0`
- `- govkit/bin/lib/framework.mjs: +29 -3`
- `- govkit/bin/lib/gates-config.mjs: +66 -0`
- `- govkit/bin/lib/gates-core.mjs: +344 -0`
- `- govkit/bin/lib/hand.mjs: +13 -5`
- `- govkit/bin/lib/level-core.mjs: +40 -3`
- `- govkit/bin/lib/level.mjs: +36 -9`
- `- govkit/bin/lib/place-state.mjs: +13 -5`
- `- govkit/bin/lib/plan-state.mjs: +28 -9`
- `- govkit/bin/lib/plan.mjs: +2 -35`
- `- govkit/bin/lib/record-cmd.mjs: +7 -3`
- `- govkit/bin/lib/render.mjs: +27 -44`
- `- govkit/bin/lib/section-hash.mjs: +20 -6`
- `- govkit/bin/lib/text-size-core.mjs: +1 -1`
- `- govkit/bin/lib/text-size.mjs: +4 -10`
- `- govkit/bin/render.mjs: +6 -6`
- `- govkit/bin/text-limits.mjs: +3 -3`
- `- govkit/cards/completion.md: +6 -15`
- `- govkit/cards/delivery-review.md: +3 -5`
- `- govkit/cards/plan-review.md: +4 -4`
- `- govkit/cards/planning.md: +77 -165`
- `- govkit/config/gates.yaml: +109 -0`
- `- govkit/docs/action-command.md: +47 -40`
- `- govkit/docs/completion.md: +35 -117`
- `- govkit/docs/hand-over.md: +24 -17`
- `- govkit/docs/ratings-policy.md: +52 -84`
- `- govkit/preamble/findings-route.md: +1 -1`
- `- govkit/records/change.md: +1 -1`
- `- govkit/records/items.md: +2 -2`
- `- govkit/rules/always.md: +3 -8`
- `- govkit/rules/findings.md: +10 -8`
- `- govkit/rules/follow-ups.md: +4 -4`
- `- govkit/rules/ratings.md: +4 -7`
- `- govkit/start-limits.txt: +6 -7`
- `- govkit/text-limits.txt: +22 -24`
- `- tests/govkit-slow/action-corrections.test.mjs: +19 -4`
- `- tests/govkit-slow/action-intent.test.mjs: +13 -10`
- `- tests/govkit-slow/complete-merge.test.mjs: +80 -9`
- `- tests/govkit-slow/deliver.test.mjs: +100 -15`
- `- tests/govkit-slow/delivery-gates.test.mjs: +45 -3`
- `- tests/govkit-slow/hand-packets.test.mjs: +3 -1`
- `- tests/govkit-slow/open.test.mjs: +36 -4`
- `- tests/govkit/advance.test.mjs: +260 -0`
- `- tests/govkit/check-route.test.mjs: +49 -7`
- `- tests/govkit/framework.test.mjs: +43 -5`
- `- tests/govkit/gates-core.test.mjs: +384 -0`
- `- tests/govkit/inputs.test.mjs: +31 -0`
- `- tests/govkit/plan.test.mjs: +16 -0`
- `- tests/govkit/record.test.mjs: +35 -4`
- `- tests/govkit/render.test.mjs: +58 -84`
- `- tests/govkit/section-hash.test.mjs: +247 -1`
- `- tests/govkit/text-limits.test.mjs: +50 -14`

## What the agent proved
- task 1: done — task 1: Create declarative govkit/config/gates.yaml, trusted loader gates-config.mjs, and single pure verdict owner gates-core.mjs
- task 2: done — Split Ratings & models digest from Intent scope digest, bound both across route/approval checks with legacy compatibility, and enforced the ledger-backed post-Gate-0 rating ratchet in level.
- task 3: done — task 3: Align plan.mjs and ask-composer.mjs on trusted gates.yaml decisions
- task 4: done — task 4: Added text-limits --check and extended changesBetween to both limit lists
- task 5: done — task 5: Preserved Not accepted rejection text and wired record-cmd.mjs to trusted gates-config and gates-core
- task 6: done — task 6: Separated plan-review, delivery-review, and execution recovery round counters through finding-core and action.mjs
- task 7: done — Cut over reviewer choice, draft selection, and hand-off consumers to gates-core/gates.yaml and proved reviewReadiness and policy-digest invalidation.
- task 8: done — task 8: Extracted pure publication and completion report formatting from complete.mjs into complete-core.mjs
- task 9: done — task 9: Wired complete.mjs to consume gates-core Gate 7 verdicts and aligned slow completion tests
- task 10: done — task 10: Implemented govkit advance orchestrator, trailers, idempotent dispatch, and real-git CLI smoke test
- task 11: done — Rewrite planning.md as additive-reveal card with render, action, limit lists, and tests
- task 12: done — task 12: Update review/completion cards, kit rules, preamble, regenerate AGENTS.md last, and keep both limit lists and framework.test.mjs green
- task 13: done — task 13: Update templates, remove temporary WAYS export, ratchet both limit lists, and align hand-packets
- task 14: done — task 14: Exposed human-readable govkit framework inspector rendering # Gates from trusted gates.yaml
- task 15: done — Updated four maintained policy and user guides under govkit/docs/ to align with Gates 0-7, govkit advance, govkit framework, Gate 7 auto-merge vs owner-accept, and Gate 3/6 isolated review + additive-reveal planning.
- task 1: done — Repair Gate 3 skip and Gate 6 declarative worker diff bounds in gates.yaml and gates-core.mjs (finding 26.4)
- task 2: done — Repair level-core.mjs comment boundary and remove retired simpleOnBranch import in section-hash.test.mjs (finding 26.3)
- task 5: done — Align record.test.mjs pins with protected capability-delta floor and additive-reveal Intent View (finding 26.3)
- task 6: done — Fix per-cycle roundsSince call and open-findings guard ordering in action.mjs (findings 26.2, 26.5)
- task 7: done — Consume declarative Gate 6 reviewerMode and worker bounds from gates-core.mjs in deliver-core.mjs (finding 26.4)
- task 9: done — Align complete-merge.test.mjs and open.test.mjs step-name pins with additive-reveal planning.md (finding 26.3)
- task 10: done — Fix REQ_FILE regex in advance.mjs and develop-plan pin in check-route.test.mjs (findings 26.3, 26.6)
- task 11: done — Exempt Gate 7 auto-merge simpleEnd in action.mjs, align develop-plan step lookup and render.test.mjs pin (findings 26.1, 26.3)
- task 15: done — Fix Govkit-Gate trailer syntax and remove retired four-path prescriptions in govkit/docs/action-command.md (finding 26.7)
- delivery check: passed

## Human acceptance
1. mechanical-gates-and-advance · A rating follows the facts · Rating before Gate 0 (proof): `# Intent` requires `risk`, `openness`, and `reach` with reasons before Gate 0 approval; queued items need not be rated yet
2. mechanical-gates-and-advance · A rating follows the facts · The ask at Gate 0 (proof): Gate 0 ask displays ratings with reasons and a 1-line projected gate trace
3. mechanical-gates-and-advance · A rating follows the facts · Firm ratings from parts affected (proof): `# Plan` firms reach from Parts affected and risk from chosen approach; Gate 2/4 stops show firm ratings
4. mechanical-gates-and-advance · A rating follows the facts · One-way ratchet on new facts (proof): Post-Gate-0 escalation raises rigor/ratings without invalidating `# Intent` scope hash, records why, and runs newly required gates before continuing (even if diff later shrinks)
5. mechanical-gates-and-advance · A rating follows the facts · A rating that looks too high (proof): Agent may note a rating looks too high, but gate rigor stays unchanged without owner words
6. mechanical-gates-and-advance · A rating follows the facts · Cost alone (proof): Cost alone never relaxes a rating or gate
7. mechanical-gates-and-advance · A rating follows the facts · Rating dimensions validated by project evidence (owner): Completed `plans/` audit (35-plan ledger census + 72-plan diff census) distinguishes measured patterns from policy choices and owner confirms retained dimensions and floors
8. mechanical-gates-and-advance · A rating follows the facts · The owner overrides a rating or gate (proof): Owner override updates the rating/gate immediately with owner words recorded and does not re-approve already-approved sections
9. mechanical-gates-and-advance · A rating follows the facts · Rating at the end of Phase 1 (proof): Retired scenario replaced by `Rating before Gate 0`
10. mechanical-gates-and-advance · A rating follows the facts · The ask about what is wanted (proof): Retired scenario replaced by `The ask at Gate 0`
11. mechanical-gates-and-advance · A rating follows the facts · At the ask (proof): Retired scenario replaced by `Firm ratings from parts affected`
12. mechanical-gates-and-advance · A rating follows the facts · Simple work after the yes (proof): Retired scenario replaced by `One-way ratchet on new facts`
13. mechanical-gates-and-advance · A rating follows the facts · A new fact (proof): Retired scenario replaced by `One-way ratchet on new facts`
14. mechanical-gates-and-advance · A rating follows the facts · The owner names the simple path (proof): Retired scenario replaced by `The owner overrides a rating or gate`
15. mechanical-gates-and-advance · A rating follows the facts · The owner sets a rating (proof): Retired scenario replaced by `The owner overrides a rating or gate`
16. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 0 — Intent (proof): New or scope-hash-changed `# Intent` stops at Gate 0 with 1-line gate projection; unchanged scope hash passes
17. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 1 — Research (proof): Gate 1 runs inline for bounded checks or dispatches research worker for broad audits/outside sources
18. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 2 — Design Stop (proof): `Ask:` tradeoffs, unapproved always-ask actions, or middle/high openness stop at Gate 2; otherwise Gate 2 skips
19. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 3 — Plan Review (proof): Low risk + low openness + localized + no protected surface or declared capability delta returns `none`; otherwise dispatches `isolated` plan review
20. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 4 — Pre-Build Stop (proof): Stops when Gate 2 was skipped and Gate 3 ran `isolated`, or Gate 3 altered meaning/scope; otherwise auto-proceeds
21. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 5 — Execution (proof): Blocks build before pre-build gate passes and routes to in-context, worker, or `loop.mjs` by task/file/verification/complexity
22. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 6 — Delivery Review (proof): Always runs `deliver-check` first; returns `isolated`, `same-context`, or `none` per risk, flags, protected floor, diff thresholds, and affirmative proof + intent fit
23. mechanical-gates-and-advance · The ratings decide which steps are done · Gate 7 — Completion (proof): Returns `owner-accept` when risk or reach is middle or high, manual scenarios exist, or waivers/limit raises exist; otherwise `auto-merge` with affirmative proof
24. mechanical-gates-and-advance · The ratings decide which steps are done · Mechanical floors cannot be bypassed (proof): Touching `capabilities/` (including declared capability deltas), `govkit/cards/`, `govkit/rules/`, `govkit/config/gates.yaml`, `govkit.yaml`, or exceeding diff thresholds forces `isolated` at Gates 3 and 6 regardless of low self-ratings
25. mechanical-gates-and-advance · The ratings decide which steps are done · Declarative gate config and human inspection (proof): Gate rules, floors, thresholds, and required sections live in schema-validated `govkit/config/gates.yaml` (not hardcoded in JS), and `govkit framework` (full or slice: gates, cards, rules, records, profiles) prints them readably
26. mechanical-gates-and-advance · The ratings decide which steps are done · Simple work (proof): Retired named-path scenario replaced by Gates 0–7
27. mechanical-gates-and-advance · The ratings decide which steps are done · Simple work small enough to do in place (proof): Retired named-path scenario replaced by Gates 0–7
28. mechanical-gates-and-advance · The ratings decide which steps are done · Work in place turns out larger (proof): Retired named-path scenario replaced by `One-way ratchet on new facts` and Gate 6 thresholds
29. mechanical-gates-and-advance · The ratings decide which steps are done · The kit checks what was done in place (proof): Retired named-path scenario replaced by Gate 6 `deliver-check`
30. mechanical-gates-and-advance · The ratings decide which steps are done · A plan of simple work outside its item (proof): Retired named-path scenario replaced by Gate 0 hash invalidation and intent-fit check
31. mechanical-gates-and-advance · The ratings decide which steps are done · Other work (proof): Retired named-path scenario replaced by Gates 0–7
32. mechanical-gates-and-advance · The ratings decide which steps are done · A plan with a design choice (proof): Retired named-path scenario replaced by `Gate 2 — Design Stop`
33. mechanical-gates-and-advance · The ratings decide which steps are done · A plan with no design choice (proof): Retired named-path scenario replaced by `Gate 4 — Pre-Build Stop`
34. mechanical-gates-and-advance · The ratings decide which steps are done · An item on every path (proof): Retired named-path scenario replaced by `Gate 0 — Intent`
35. mechanical-gates-and-advance · The ratings decide which steps are done · Nothing is built before a yes (proof): Retired named-path scenario replaced by `Gate 5 — Execution`
36. mechanical-gates-and-advance · The ratings decide which steps are done · Research beyond the repository (proof): Retired named-path scenario replaced by `Gate 1 — Research`
37. mechanical-gates-and-advance · The ratings decide which steps are done · A rating changes the path (proof): Retired named-path scenario replaced by `One-way ratchet on new facts`
38. mechanical-gates-and-advance · Every path leaves the same trace · Compact gate trailers (proof): `govkit advance` writes parseable `Govkit-Gate:` commit trailers instead of per-gate prose templates
39. mechanical-gates-and-advance · Every path leaves the same trace · A gate that is skipped (proof): `none`/`skip` gates are auto-skipped with no empty record section written
40. mechanical-gates-and-advance · Every path leaves the same trace · What a record must hold (proof): `govkit advance` validates only sections due for the current gate and `change.md` state
41. mechanical-gates-and-advance · Every path leaves the same trace · A worker dispatched by a gate (proof): Workers/reviewers dispatched by gates start through the kit, carry role names, and record cost
42. mechanical-gates-and-advance · Every path leaves the same trace · The record of simple work (proof): Retired named-path scenario replaced by `Compact gate trailers`
43. mechanical-gates-and-advance · Every path leaves the same trace · The record of work done in place (proof): Retired named-path scenario replaced by `Compact gate trailers`
44. mechanical-gates-and-advance · Every path leaves the same trace · A step that is not due (proof): Retired named-path scenario replaced by `A gate that is skipped`
45. mechanical-gates-and-advance · Every path leaves the same trace · A worker on the simple path (proof): Retired named-path scenario replaced by `A worker dispatched by a gate`
46. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Intent View before Gate 0 approval (proof): `start planning` before Gate 0 prints only Intent instructions and `govkit advance`
47. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Approving a sequence of items (proof): Approving a sequence records lightweight wanted items + dependencies and creates `change.md` for the starting item
48. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Expanded View after Gate 0 approval (proof): Post-Gate-0 planning unlocks Plan/execution-prep instructions with Intent as locked-by-default reference (delta block in same session, full once in fresh session)
49. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Single transition command (proof): `govkit advance <name>` validates, commits, evaluates Gates 0–7, auto-skips, dispatches idempotently, and prints a 1-line gate trace
50. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Revising Intent after Gate 0 (proof): Editing `# Intent` scope after Gate 0 invalidates Gate 0 on next `govkit advance` and triggers targeted re-approval
51. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Findings stop work (proof): Open findings surface resolution on `govkit advance` and all compatibility adapters before approval or build gates pass
52. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Phase 1 runs on every path (proof): Retired scenario replaced by `Intent View before Gate 0 approval`
53. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Phase 2 is shaped by the path (proof): Retired scenario replaced by `Expanded View after Gate 0 approval`
54. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Revising an item during Phase 2 (proof): Retired scenario replaced by `Revising Intent after Gate 0`
55. mechanical-gates-and-advance · Planning runs in two code-rendered phases · Findings step only on re-entry (proof): Retired scenario replaced by `Findings stop work`
56. mechanical-gates-and-advance · A change reaches the default branch only on the owner's yes · The owner accepts (proof): Gate 7 `owner-accept` merges only after owner yes and passing project check on merged code
57. mechanical-gates-and-advance · A change reaches the default branch only on the owner's yes · A change is withdrawn (): no row in the plan
58. mechanical-gates-and-advance · A change reaches the default branch only on the owner's yes · Gate 7 auto-merge (proof): Eligible low-risk, low-reach, proof-only change merges on Gate 0 approval, applies approved requirement deltas, and prints diff + proof report + cost
59. mechanical-gates-and-advance · A change reaches the default branch only on the owner's yes · Auto-merge blocked by finding (proof): Open finding blocks Gate 7 auto-merge and stops to ask the owner
60. mechanical-gates-and-advance · A change reaches the default branch only on the owner's yes · Simple work is finished (proof): Retired named-path scenario replaced by `Gate 7 auto-merge`
61. mechanical-gates-and-advance · A change reaches the default branch only on the owner's yes · Simple work with a finding left (proof): Retired named-path scenario replaced by `Auto-merge blocked by finding`
62. mechanical-gates-and-advance · The owner accepts what they can observe · The owner is asked to accept (proof): Gate 7 `owner-accept` ask lists delivered work, proof-shown scenarios, and owner-observed scenarios with how to check
63. mechanical-gates-and-advance · The owner accepts what they can observe · A scenario shown by a proof (): no row in the plan
64. mechanical-gates-and-advance · The owner accepts what they can observe · A scenario the owner checks (): no row in the plan
65. mechanical-gates-and-advance · The owner accepts what they can observe · Ticked tasks (proof): Ticked tasks still stop for Gate 7 `owner-accept` when required
66. mechanical-gates-and-advance · The owner accepts what they can observe · Proof-only change at Gate 7 auto-merge (proof): Gate 6 verifies affirmative current proof for every scenario and intent fit before Gate 7 auto-merges and prints diff + proof report
67. mechanical-gates-and-advance · The owner accepts what they can observe · Part of a change is not accepted (): no row in the plan
68. mechanical-gates-and-advance · The owner accepts what they can observe · Simple work that changes a requirement (proof): Retired named-path scenario replaced by `Gate 7 auto-merge`
69. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · Auto-merged low-risk change (proof): Owner is asked once at Gate 0 and shown diff + proof report after Gate 7 auto-merge
70. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · Change with design or pre-build stop and acceptance (proof): Owner stops only at due gates (at most 3 on happy path since Gates 2 and 4 are mutually exclusive)
71. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · What is wanted is worked out in conversation (proof): Planning may converse before Gate 0 and approves once at Gate 0
72. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · Several things to ask in one action (proof): Multiple owner questions at one gate are grouped into one stop with recommendations
73. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · A question the agent can settle (): no row in the plan
74. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · A question only the owner can answer (): no row in the plan
75. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · Simple work (proof): Retired named-path scenario replaced by `Auto-merged low-risk change`
76. mechanical-gates-and-advance · The owner is stopped only to approve what is wanted, to approve the plan and to accept the change · A change with nothing unusual (proof): Retired named-path scenario replaced by `Change with design or pre-build stop and acceptance`
77. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · Gate 3 plan review (proof): Gate 3 `isolated` dispatches isolated plan reviewer and records review before execution
78. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · Gate 6 delivery review (proof): `deliver-check` runs first, then required `same-context` or `isolated` review before Gate 7
79. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · Gate 3 returns none (proof): Gate 3 `none` skips plan review; Gate 6 checks delivery against `change.md`
80. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · Gate 6 returns none (proof): Small (`<=50`L, `<=2`F), low-risk, non-protected in-context edit records `deliver-check` + affirmative proof + intent fit before Gate 7 without starting a separate reviewer
81. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · A correction after a review (): no row in the plan
82. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · A correction that replaces most of the plan (): no row in the plan
83. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · A correction that changes most of the delivery (): no row in the plan
84. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · A plan is written (proof): Retired scenario replaced by `Gate 3 plan review`
85. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · A delivery is made (proof): Retired scenario replaced by `Gate 6 delivery review`
86. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · Tasks on the simple path (proof): Retired scenario replaced by `Gate 3 returns none` / `Gate 6 delivery review`
87. mechanical-gates-and-advance · Everything written is checked at least once, and the ledger attests to it · Work done in place (proof): Retired scenario replaced by `Gate 6 returns none`
88. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · The mechanical check (): no row in the plan
89. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · A proof that fails (): no row in the plan
90. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · A proof or a check that runs long (): no row in the plan
91. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · One check at a time (): no row in the plan
92. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · A worker's account of a proof (): no row in the plan
93. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · A correction is checked again (): no row in the plan
94. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · The project's check runs once (): no row in the plan
95. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · Who reviews the delivery (proof): Gate 6 runs `deliver-check` first and selects `isolated`, `same-context`, or `none` per risk, flags, protected floor, diff thresholds, and affirmative proof + intent fit
96. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · A reviewed delivery is corrected (): no row in the plan
97. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · What the review judges (): no row in the plan
98. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · The owner overrides who reviews (): no row in the plan
99. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · All failures remain visible (): no row in the plan
100. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · A proof states an expected result (): no row in the plan
101. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · Review overlaps a check (): no row in the plan
102. mechanical-gates-and-advance · The delivery passes only after mechanical checks and review against the plan · Trustworthy cumulative checks (): no row in the plan
103. mechanical-gates-and-advance · After two rounds of findings the owner is asked · A third round (): no row in the plan
104. mechanical-gates-and-advance · After two rounds of findings the owner is asked · Every unsupervised retry counts (proof): Plan-review, delivery-review, and execution recovery rounds are each counted separately from the owner's last answer at a stop (`STOP_AT = 2` per cycle)
105. mechanical-gates-and-advance · After two rounds of findings the owner is asked · The owner answers (): no row in the plan
106. mechanical-gates-and-advance · After two rounds of findings the owner is asked · Owner words recorded for another reason (): no row in the plan
107. mechanical-gates-and-advance · After two rounds of findings the owner is asked · No separate counter (): no row in the plan
108. mechanical-gates-and-advance · After two rounds of findings the owner is asked · Consecutive execution retries (): no row in the plan
109. mechanical-gates-and-advance · After two rounds of findings the owner is asked · Progress survives an answer (): no row in the plan

## Follow-ups raised
- unify-the-in-context-vs-fresh-worker-exe-20261217 (open): Unify the in-context vs fresh-worker execution rule in one place (gates.yaml Gate 5) and use it consistently
- show-concise-highlights-instead-of-line-20261217 (open): Show concise highlights instead of line-by-line diffs in revisedShown and format scenario rows readably
- require-necessity-before-escalating-a-fi-20261217 (taken): Require necessity before escalating a finding into separate work
- make-owner-ask-stops-more-compact-collap-20261217 (open): Make owner-ask stops more compact: collapse ratings/risks, summarize non-increasing kit-text size, and tighten choice block
- exclude-non-protected-plan-metadata-part-20261217 (open): Exclude non-protected plan metadata (Parts affected, Kit text proof, Research relied on) from plan.meaning hash so task-only corrections do not trigger extra plan reviews
- dispatch-delivery-review-remediation-as-20261217 (open): Dispatch delivery-review remediation as one combined worker unit instead of reopening individual tasks
- count-review-failure-rounds-separately-f-20261217 (taken): Count review-failure rounds separately from execution replanning rounds
- close-non-filed-partly-done-blocked-loop-20261217 (open): Close non-filed/partly-done/blocked loop worker sessions and prior blocked loop terminals automatically
- calibrate-task-readiness-on-accepted-del-20261217 (taken): Calibrate task readiness on accepted delivery cost

## What acceptance does
- Merge change/mechanical-gates-and-advance into main, apply item requirement deltas, publish as policy says, and remove the change branch/worktree.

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
- `new: govkit/config/gates.yaml`, `new: govkit/bin/lib/gates-core.mjs`: declarative, schema-validated gate specification object (`gates.yaml`, protected by its own floor) and pure zero-I/O evaluator (`gates-core.mjs`) for Gates 0–7, pre-build + delivery mechanical floors, one-way ratchet, affirmative scenario proof + intent-fit check, gate trace formatting, and `Govkit-Gate:` trailer formatting/parsing · used by: `advance.mjs`, `framework.mjs`, `action-core.mjs`, `ask-composer.mjs`, `complete-core.mjs`, `render.mjs`, `level.mjs`.
- `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`: render `# Gates` section from `govkit/config/gates.yaml` alongside cards, rules, records, and profiles, exposed as `govkit framework [gates|cards|rules|records|profiles]` · used by: `govkit.mjs` CLI and human owners.
- `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/level.mjs`, `govkit/bin/lib/level-core.mjs`: separate `## Ratings & models` from `# Intent` scope hash so post-Gate-0 rating raises do not invalidate approved `# Intent`, support `change.md` ratings, and enforce the one-way ratchet · used by: `advance.mjs`, `action.mjs`, `plan-state.mjs`.
- `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`: delegate `follows()` and Gate 0 ask projection to `gates-core.mjs` (removing `followsBasic` duplication and keeping a temporary `WAYS` alias until Task 9 cutover) · used by: `govkit` CLI across all stages.
- `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size-core.mjs`, `govkit/bin/lib/record-cmd.mjs`: add `--check` exit mode, extend `changesBetween` to cover both `govkit/text-limits.txt` and `govkit/start-limits.txt`, and preserve open rejection reasons in `## Not accepted` · used by: `loop.mjs`, `complete.mjs`, `record`, `text-limits` checks.
- `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/deliver.mjs`: separate plan-review, delivery-review, and execution recovery round counters in `roundsSince`, retire `simple` branch/baseline derivations (`plan-state.mjs`, `deliver.mjs`), and verify `reviewReadiness` guard · used by: `advance.mjs`, `action.mjs`, `deliver-check`, `hand.mjs`.
- `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/action-core.mjs`: thin I/O orchestrator for `govkit advance <name>` with pinned research/execution selection, idempotent commit/dispatch, `Govkit-Gate:` trailers, and hold/review/proof guards across `advance` and compatibility routes · used by: all agents and CLI users.
- `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`: extract pure Gate 7 verdict/report helpers into `complete-core.mjs` (code-design §4) and wire Gate 7 `auto-merge` with affirmative proof, intent-fit, and merge-candidate HEAD equality through existing merge/check safety · used by: `advance.mjs`, `completion`.
- `govkit/cards/planning.md`, `govkit/bin/lib/render.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/action.mjs`: additive-reveal `planning.md` (`Intent View` + `Expanded View`) moved together with renderer and `start planning` wiring · used by: planning sessions.
- `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/preamble/findings-route.md`, `AGENTS.md`: gate-aligned cards/rules/preamble and `AGENTS.md` regenerated LAST after `findings-route.md` · used by: every agent session.
- `govkit/records/change.md`, `govkit/records/items.md`, `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`: gate-aligned templates and both limit lists updated for `planning/intent` and `planning/expanded` · used by: `record`, `text-limits`, `start`.
- `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/completion.md`, `govkit/docs/hand-over.md`: update maintained policy/user guidance from the four named paths to Gates 0–7 and `govkit advance` · used by: human owners and maintainers.
- `capabilities/proportion.md`, `capabilities/planning.md`, `capabilities/completion.md`, `capabilities/owner-approvals.md`, `capabilities/review.md`: requirement deltas applied at completion per item spec · used by: project specification.
- `tests/govkit/` and `tests/govkit-slow/`: direct red/green unit and slow-lane tests inside each task's green boundary plus real non-mocked `govkit advance` CLI smoke test · used by: project check suite.
- Evidence read: research reports `#381`, `#383`, `#385` (each stopped at source budget), planner notes `#386` (72-plan actual non-`plans/` diff census + code seam checks) and the new planner note (`git interpret-trailers` outside-practice check + `capabilities/review.md` R4/R8 and `govkit/docs/` audit), `records:items/mechanical-gates-and-advance.md`, `records:research.md` (`#312`, `#341`, `#343`, `#354`, `#355`, `#369`), and all 11 taken-up follow-up records.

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
| `govkit/cards/planning.md` | remove | Work out with the owner what is wanted in Phase 1, then plan the chosen item | card `planning` | Retired 4-way Phase 1/2 projection under `planning` R15 |
| `govkit/cards/planning.md` | add | Intent View (before Gate 0): draft `# Intent` with ratings and run `govkit advance <name>`. | card `planning` | Behavioral directive for pre-Gate-0 planning; code cannot judge intent framing |
| `govkit/cards/planning.md` | add | Expanded View (after Gate 0, Intent locked-by-default): draft `# Plan`, settle findings, and run `govkit advance <name>`. | card `planning` | Behavioral directive for post-Gate-0 planning; code enforces hashes while card directs agent sequencing |
| `govkit/cards/plan-review.md` | remove | 8. review `level-right` · Confirm the three ratings (risk, openness, reach), each with its reason, and with them the route. A rating that is too low is a finding. | card `plan-review` | Retired named-path route phrasing under `proportion` R3 |
| `govkit/cards/plan-review.md` | add | Confirm the three ratings, mechanical floors, and provisional task-readiness signals (`>5` steps, `>4` files, `~60k` tokens as review prompts); an under-rated dimension or bypassed floor is a finding. | card `plan-review` | Reviewer judgment prompt that cannot be enforced purely in code because signals are provisional, not hard caps |
| `govkit/cards/delivery-review.md` | remove | 5. review `stays-within-plan` · The owner approved the item of simple work, and was shown no parts and no tasks: the planner wrote those after the yes, and no one reviewed them. Read the result against the item, then against the planner's tasks and Parts affected. Did the result stay within what the item says changes, and clear of what it lists as not included? A result that goes outside the item is a finding, also where a task asked for it. | card `delivery-review` | Retired `simple` path wording under `review` R1 |
| `govkit/cards/delivery-review.md` | add | When Gate 3 returned `none`, judge whether the delivery stays within `# Intent` and clear of `Not included` in `change.md`. | card `delivery-review` | Semantic scope-fit judgment for reviewers when no plan review ran; complements mechanical write-boundary checks |
| `govkit/cards/completion.md` | remove | 4. act `merge-on-yes` · Take the route `accepted` with no owner words. | card `completion` | Retired `simple` route phrasing under `completion` R1 |
| `govkit/cards/completion.md` | add | Run `govkit advance <name>` at Gate 7; when `owner-accept` is due, present the ask and record the owner's words. | card `completion` | Directs agent hand-off to `govkit advance` without duplicating command-owned merge/report mechanics |
| `govkit/rules/ratings.md` | remove | Mark in-place at Phase 1 end only with all ratings low: wording or a setting value in one or two safe-listed files, no code or requirement change, and one look or command shows it right. | rule `ratings` | Retired `in-place` path under `proportion` R2–R3 |
| `govkit/rules/ratings.md` | add | Rate risk middle or high when changing agent-facing instructions, review/approval sequencing, or core gates; protected-surface floors force isolated review regardless of self-ratings, and post-Gate-0 ratings follow a one-way ratchet. | rule `ratings` | Judgment anchor for rating risk; code enforces protected floors while only the agent can judge stakes/reversibility |
| `govkit/rules/always.md` | remove | - **Done in place:** approved wording or setting edit on the safe list, no requirement change. Intake edits only after the kit marks it in place. | rule `always` (regenerated into `AGENTS.md`) | Retired four named paths under `proportion` R3 |
| `govkit/rules/always.md` | add | Stateless Gates 0–7 with mechanical floors govern stops: the owner stops only at due Gates 0, 2, 4, or 7; advance work with `govkit advance <name>`. | rule `always` (regenerated into `AGENTS.md`) | Always-on workflow boundary loaded before any command runs |
| `govkit/rules/findings.md` | remove | - **Tasks:** amend in planning; stop for the owner if the simple path bars amendment. | rule `findings` | Retired `simple` path reference under `proportion` R3 |
| `govkit/rules/findings.md` | add | Plan-review, delivery-review, and execution recovery rounds each stop after two unsupervised tries; before escalating a finding into separate work, distinguish observed failure, unavoidable safety constraint, and prediction, and try local correction, re-slicing, in-scope replanning, or deferral first (preserving genuine preventive safety stops). | rule `findings` | Judgment rule for escalation disposition; code counts rounds while only the planner/reviewer can judge necessity |
| `govkit/rules/follow-ups.md` | add | Before filing separate work from a finding, apply the necessity check in `govkit rule findings`. | rule `follow-ups` | Single cross-reference avoiding prose duplication between `findings.md` and `follow-ups.md` |
| `govkit/records/change.md` | remove | > Rule `ratings`; Phase 1 ratings stay `(first guess)` until made firm from Parts affected. | template `records/change.md` | Replace Phase 1 wording with Gate 0 wording under `proportion` R2 |
| `govkit/records/change.md` | add | > Rule `ratings`; pre-Gate-0 ratings stay `(first guess)` until made firm from Parts affected, then follow the one-way ratchet. | template `records/change.md` | Inline template hint read only while drafting `change.md` |
| `govkit/records/items.md` | remove | > For simple or in-place work, say briefly why this is enough. | template `records/items.md` | Retired `simple`/`in-place` wording under `proportion` R3 |
| `govkit/records/items.md` | add | > For low-risk localized work, state briefly why proofs cover every scenario. | template `records/items.md` | Inline template hint for proof-only items |
| `govkit/preamble/findings-route.md` | remove | An open finding stops work at the next non-review step, before any approval or write. Take no route other than `findings` while a line is open. | preamble `findings-route` | Align with `govkit advance` while preserving the stop across every compatibility adapter |
| `govkit/preamble/findings-route.md` | add | An open finding stops work before any approval, build, or write on `govkit advance` and every route until resolved. | preamble `findings-route` | Shared preamble enforcing the all-write findings stop across `advance` and legacy routes |

## Research relied on
- `#380` / `#381` (Report 1; stopped at source budget): mapped principal named-path callers (`plan.mjs`, `ask-composer.mjs` `followsBasic`, `level.mjs`, `action.mjs`, `complete.mjs`, `render.mjs`), `section-hash.mjs` / `change-artifact.mjs` APIs, `git interpret-trailers`, and all 11 taken-up follow-ups.
- `#382` / `#383` (Report 3; stopped at source budget): mapped `planning.md` 4-way projection (`12,576` B), kit-text files, capability conflicts, and test pins.
- `#384` / `#385` (Report 2; stopped at source budget): 35-plan retrospective ledger census (explicitly noting review-exposure confounding prevents statistical proof of incremental rating signal), `slim-ceremony-and-triage` round trace (entries 6, 17, 20), and incident analysis from `#312`, `#341`, `#343`, `#354`, `#355`.
- `#386` (Planner note 1): measured actual non-`plans/` git diff lines and files across all 72 accepted plans (`<=50`L 1/8, `51–150`L 2/8, `151–400`L 8/16, `401+`L 36/40; `<=5`F 3/15, `6–10`F 5/10, `11+`F 39/47) and verified `deliver.mjs:reviewReadiness`, `text-size-core.mjs:changesBetween`, and `record-cmd.mjs:417`.
- Draft planner note (`research.note.md`): brief outside-practice check confirming `git interpret-trailers` CI-gate conventions (preserve across merges, standardize keys, never treat trailers alone as authority) plus exact `capabilities/review.md` R4/R8 and `govkit/docs/` path audit.

## Tasks

### Tests
- Declarative `govkit/config/gates.yaml` schema validation (fail-closed on invalid config), stateless Gates 0–7 evaluation, pre-build + delivery protected floors (incl. `gates.yaml` and declared capability deltas), Gate 6 diff thresholds (50L/2F in-context; 150L/5F worker/loop), affirmative scenario proof + intent-fit check, Gate 7 `auto-merge` (low risk + low reach) vs `owner-accept`, one-way ratchet (incl. post-escalation shrink), and `Govkit-Gate:` trailer format/parse · risk of silent unauthorized merge, config typo, or bypassed review floor · pure in-process tests in `tests/govkit/gates-core.test.mjs` + `code-boundaries.test.mjs` · Task 1
- Human-readable `govkit framework [gates|cards|rules|records|profiles]` inspector rendering `# Gates` from `govkit/config/gates.yaml` alongside cards, rules, records, and profiles · risk of stale or missing owner inspection view · in-process tests in `tests/govkit/framework.test.mjs` · Task 12
- Rating-section hash separation from `# Intent` scope hash and `level.mjs` one-way ratchet on `change.md` and legacy `plan.md` · risk of legitimate rating raise invalidating Gate 0 or scope drift sneaking past · in-process tests in `tests/govkit/section-hash.test.mjs` · Task 2
- Delegated `follows()` and Gate 0 projected gate trace in `plan.mjs` / `ask-composer.mjs` · risk of `plan.mjs`/`ask-composer.mjs` drift · in-process tests in `tests/govkit/plan.test.mjs` · Task 3
- `text-limits.mjs --check` non-zero exit, `changesBetween` covering both limit files, and `Not accepted` rejection text preservation · risk of silent limit failures or dropped rejection reasons · in-process tests in `tests/govkit/text-limits.test.mjs` and `tests/govkit/record.test.mjs` · Task 4
- Separate plan/delivery/execution round counting (`roundsSince`), retired `simple` baselines in `plan-state.mjs`/`deliver.mjs`, and `reviewReadiness` terminal-check guard · risk of premature 3-round stop on first delivery review or dispatching review on running check · slow-lane tests in `tests/govkit-slow/action-corrections.test.mjs` and `tests/govkit-slow/deliver.test.mjs` · Task 5
- `govkit advance <name>` validation, `Govkit-Gate:` trailers, auto-skip, idempotent dispatch, hold/review/proof/ratchet guards, `# Intent` scope invalidation, open-finding stop, and real non-mocked CLI smoke run in a cleaned temp repo · risk of broken orchestration or double-dispatch on retry · integration tests in `tests/govkit/advance.test.mjs` and `tests/govkit/check-route.test.mjs` · Task 6
- Gate 7 `auto-merge` vs `owner-accept` through actual `complete.mjs` (missing/stale/human-only scenarios, out-of-scope tasks, changed merge-candidate HEAD, open finding block, diff + proof report) · risk of unsafe auto-merge · slow-lane tests in `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/open.test.mjs` · Task 7
- Additive-reveal `planning.md` rendering (`Intent View`, `Expanded View`, same-session delta vs fresh session) and `start planning` wiring · risk of broken planning card projection · in-process + slow tests in `tests/govkit/render.test.mjs`, `tests/govkit/inputs.test.mjs`, `tests/govkit-slow/action-intent.test.mjs` · Task 8
- Gate-aligned cards/rules/preamble, regenerated `AGENTS.md`, updated `govkit/text-limits.txt` + `govkit/start-limits.txt`, and `hand-packets` alignment · risk of stale static rules or limit mismatch · tests in `tests/govkit/framework.test.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit-slow/hand-packets.test.mjs` · Tasks 9, 10

### Documentation
- `AGENTS.md` · every agent session in this repository · project agent rules & regenerated managed static block · replace 4 named paths with Gates 0–7, mechanical floors, `govkit advance`, and clean stale capability count · Task 9
- `govkit/docs/ratings-policy.md` · owners and maintainers · ratings & gate policy guide · replace 4 named paths with Gates 0–7, mechanical floors, one-way ratchet, and concrete risk anchors · Task 11
- `govkit/docs/action-command.md` · CLI users and maintainers · command reference · document `govkit advance <name>` and compatibility adapters · Task 11
- `govkit/docs/completion.md` · owners and maintainers · completion guide · document Gate 7 `auto-merge` (low risk + low reach + affirmative proof) vs `owner-accept` · Task 11
- `govkit/docs/hand-over.md` · maintainers · hand-over & review guide · align Gate 3/6 review dispatch and additive-reveal planning hand-over · Task 11

### 1. Create declarative `govkit/config/gates.yaml` schema object and pure `gates-core.mjs` evaluator with red-first unit tests
Realizes: A rating follows the facts; The ratings decide which steps are done; Every path leaves the same trace; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; Everything written is checked at least once, and the ledger attests to it; The delivery passes only after mechanical checks and review against the plan
Write: `new: govkit/config/gates.yaml`, `new: govkit/bin/lib/gates-core.mjs`, `new: tests/govkit/gates-core.test.mjs`
Read: `govkit/config/model-roles.yaml`, `govkit/bin/lib/yaml.mjs`, `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/plan.mjs`, `tests/govkit/code-boundaries.test.mjs`
Verify: command
Actions: none
- 1.1 `new: tests/govkit/gates-core.test.mjs`: write red-first unit tests for `gates.yaml` schema validation (failing closed on missing/invalid keys), Gates 0–7 verdicts driven by parsed config (not hardcoded thresholds), pre-build Gate 3 floors (planned writes + declared item capability deltas), delivery Gate 6 floors (including `govkit/config/gates.yaml`) & diff thresholds (50L/2F in-context; 150L/5F worker/loop), affirmative current proof of every scenario + intent-fit check, Gate 7 `auto-merge` (`risk: low` + `reach: low` + clean Gate 6 + zero open findings/manual/waivers/limit-raises) vs `owner-accept`, monotonic one-way ratchet (including post-escalation diff shrink), owner-word override, and `Govkit-Gate:` trailer format/parse.
- 1.2 `new: govkit/config/gates.yaml`: declare Gates 0–7, protected surface prefixes (including `govkit/config/gates.yaml`), Gate 6 diff thresholds, required sections/records per gate, one-way ratchet rules, and Gate 7 `auto-merge` policy in human-readable YAML.
- 1.3 `new: govkit/bin/lib/gates-core.mjs`: implement pure zero-I/O `parseGatesConfig(doc)`, `evaluateGates(snapshot, config)`, `protectedSurfaceTouched(paths, capabilityDeltas, config)`, `effectiveRatchet(history, current)`, `formatGateTrace(verdicts)`, `formatGateTrailer(entry)`, and `parseGateTrailers(trailers)` so all tests pass and `code-boundaries.test.mjs` stays green.
Proof: `node --test tests/govkit/gates-core.test.mjs tests/govkit/code-boundaries.test.mjs` passes (verified red before 1.3, green after).
Where: a worker
Profile: strong-executor: defines the declarative gates.yaml schema, fail-closed validator, pre-build/delivery floor invariants, affirmative proof contract, and monotonic ratchet

### 2. Separate rating hash from `# Intent` scope hash and enforce one-way ratchet in `level.mjs`
Realizes: A rating follows the facts; Planning runs in two code-rendered phases
Write: `govkit/bin/lib/section-hash.mjs`, `govkit/bin/lib/level-core.mjs`, `govkit/bin/lib/level.mjs`, `tests/govkit/section-hash.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/change-artifact.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 2.1 `tests/govkit/section-hash.test.mjs`: add red-first tests proving editing `## Ratings & models` changes `ratings` hash without changing `# Intent` scope hash, while editing `Purpose`/`What changes`/`Definition of Done`/`Not included`/`Capability deltas` invalidates `# Intent`, and proving `level` rejects agent downgrades without `--owner` words and rejects simultaneous scope drift.
- 2.2 `govkit/bin/lib/section-hash.mjs`: hash `# Intent` excluding `## Ratings & models` and return `ratings` digest separately.
- 2.3 `govkit/bin/lib/level-core.mjs`: support reading and rewriting `Risk:` / `Openness:` / `Reach:` inside `change.md` (`## Ratings & models`) as well as legacy `plan.md`.
- 2.4 `govkit/bin/lib/level.mjs`: enforce the one-way post-Gate-0 ratchet (agent raises with `--why`; lowering or gate override requires `--owner "<words>"` recorded in ledger without re-approving unchanged `# Intent`, never trusting trailers alone as authority).
Proof: `node --test tests/govkit/section-hash.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns cryptographic section-hash boundary and tamper-resistant rating-vs-intent authority separation

### 3. Delegate `plan.mjs` and `ask-composer.mjs` path decisions to `gates-core.mjs`
Realizes: A rating follows the facts; The ratings decide which steps are done; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Write: `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/ask-composer.mjs`, `tests/govkit/plan.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/render.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 3.1 `tests/govkit/plan.test.mjs`: add red-first tests verifying `follows()` delegates to `gates-core.mjs` and Gate 0 asks (`intentShown`) include the 1-line projected gate trace.
- 3.2 `govkit/bin/lib/plan.mjs`: delegate `follows()` to `gates-core.mjs`, keeping a temporary `WAYS` compatibility export until Task 9 cutover so `render.mjs` stays green.
- 3.3 `govkit/bin/lib/ask-composer.mjs`: remove duplicated `followsBasic`, delegate to `gates-core.mjs`, and emit the 1-line projected gate trace on Gate 0 asks while preserving `owner-approvals` R1/R10 hold semantics.
Proof: `node --test tests/govkit/plan.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: mechanical delegation of existing callers to gates-core.mjs with direct unit tests

### 4. Add `text-limits --check`, fix `changesBetween`, and preserve `Not accepted` rejection text
Realizes: Every path leaves the same trace; The owner accepts what they can observe
Write: `govkit/bin/text-limits.mjs`, `govkit/bin/lib/text-size-core.mjs`, `govkit/bin/lib/record-cmd.mjs`, `tests/govkit/text-limits.test.mjs`, `tests/govkit/record.test.mjs`
Read: `govkit/bin/lib/loop.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 4.1 `tests/govkit/text-limits.test.mjs`: add red-first tests proving `text-limits.mjs --check` exits non-zero on over/under/missing/stale limits and `changesBetween` detects changes in both `govkit/text-limits.txt` and `govkit/start-limits.txt`.
- 4.2 `tests/govkit/record.test.mjs`: add red-first test proving completion `not accepted` preserves open rejection reasons instead of prefilling `## Not accepted` with `none`.
- 4.3 `govkit/bin/text-limits.mjs`: add `--check` flag returning non-zero when `!isClean(compared)`.
- 4.4 `govkit/bin/lib/text-size-core.mjs`: extend `changesBetween` to inspect both `LIST_PATH` and `START_LIST_FILE`.
- 4.5 `govkit/bin/lib/record-cmd.mjs`: stop prefilling `## Not accepted` with `none` unconditionally so rejected completion drafts preserve rejection text or refuse empty rejection.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit/record.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: three well-specified mechanical bug fixes with direct red-first unit proofs

### 5. Separate review-failure round counting, retire `simple` baselines in `plan-state`/`deliver`, and prove `reviewReadiness`
Realizes: Everything written is checked at least once, and the ledger attests to it; After two rounds of findings the owner is asked
Write: `govkit/bin/lib/finding-core.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit-slow/action-corrections.test.mjs`, `tests/govkit-slow/deliver.test.mjs`
Read: `govkit/bin/lib/ledger-state.mjs`, `govkit/bin/lib/gates-core.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 5.1 `tests/govkit-slow/action-corrections.test.mjs`: add red-first test proving execution replans/profile stops do not count toward the first delivery-review failure round (`STOP_AT = 2` per cycle).
- 5.2 `tests/govkit-slow/deliver.test.mjs`: add/verify regression test proving `reviewReadiness` rejects running or non-current checks before independent delivery review starts.
- 5.3 `govkit/bin/lib/finding-core.mjs`: separate plan-review, delivery-review, and execution recovery round counting in `roundsSince` while retaining `STOP_AT = 2` per cycle and resetting the applicable counter on owner stop answers.
- 5.4 `govkit/bin/lib/plan-state.mjs`: replace `simpleOnBranch` / `simple` baseline derivation with `gates-core.mjs` gate checks while staying under `code-limits.txt`.
- 5.5 `govkit/bin/lib/deliver.mjs`: replace `simple` baseline derivation (`deliver.mjs:35`) with `gates-core.mjs` gate checks while staying under `code-limits.txt`.
Proof: `node --test tests/govkit-slow/action-corrections.test.mjs tests/govkit-slow/deliver.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: specified round-counter separation and baseline migration with direct slow-lane proofs

### 6. Implement `govkit advance <name>`, `Govkit-Gate:` trailers, idempotent dispatch, and real CLI smoke test
Realizes: The ratings decide which steps are done; Every path leaves the same trace; Planning runs in two code-rendered phases; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change
Write: `new: govkit/bin/lib/advance.mjs`, `govkit/bin/govkit.mjs`, `govkit/bin/lib/action-core.mjs`, `new: tests/govkit/advance.test.mjs`, `tests/govkit/check-route.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/action.mjs`, `govkit/bin/lib/plan-state.mjs`, `govkit/bin/lib/deliver.mjs`, `govkit/bin/lib/hand.mjs`, `govkit/bin/lib/loop.mjs`
Verify: command
Actions: none
- 6.1 `new: tests/govkit/advance.test.mjs`: write red-first tests + a real non-mocked `node govkit/bin/govkit.mjs advance` CLI smoke test in a temp git repo (cleaned up on exit) proving Gate 0 -> auto-skip -> Gate 6 -> Gate 7 trace, `Govkit-Gate:` trailers, `# Intent` scope invalidation, protected floor forcing `isolated`, late diff expansion triggering re-review, open findings blocking `advance` and compatibility routes, hold/review/proof non-bypass, and idempotent restart after commit before dispatch (no double-dispatch).
- 6.2 `new: govkit/bin/lib/advance.mjs`: implement `advance(ctx, name, opts)` pinning research selection (inline vs worker), execution selection (in-context vs worker vs `loop.mjs`), current `deliver-check`/reviewer evidence checks, due-section validation, `Govkit-Gate:` commit trailers, idempotent dispatch recovery, and 1-line gate trace output.
- 6.3 `govkit/bin/govkit.mjs`: wire `govkit advance <name> [--owner "<words>"] [--check]` into CLI dispatch and usage help.
- 6.4 `govkit/bin/lib/action-core.mjs`: align `nextDecision`, `followsOf`, and `routeDue` with `gates-core.mjs`, keeping `route`/`open`/`record submit` as thin compatibility adapters that enforce hold, findings, and proof guards.
- 6.5 `tests/govkit/check-route.test.mjs`: update compatibility route expectations to match gate-backed routing.
Proof: `node --test tests/govkit/advance.test.mjs tests/govkit/check-route.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns orchestration state transitions, crash/retry idempotence, and cross-gate authority/hold enforcement

### 7. Extract Gate 7 completion helpers (`complete-core.mjs`) and wire affirmative-proof `auto-merge` in `complete.mjs`
Realizes: A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The delivery passes only after mechanical checks and review against the plan
Write: `govkit/bin/lib/complete-core.mjs`, `govkit/bin/lib/complete.mjs`, `tests/govkit-slow/complete-merge.test.mjs`, `tests/govkit-slow/delivery-gates.test.mjs`, `tests/govkit-slow/open.test.mjs`
Read: `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/deliver.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 7.1 `govkit/bin/lib/complete-core.mjs`: extract pure Gate 7 `auto-merge` eligibility, affirmative scenario-proof coverage, mechanical intent-fit check (tasks/writes within `# Intent` and clear of `Not included`), and diff + proof report formatting (keeping `complete.mjs` under `code-limits.txt`).
- 7.2 `govkit/bin/lib/complete.mjs`: generalize `simple` auto-completion into Gate 7 `auto-merge` reusing merge, project-check, requirement-delta application, and merge-candidate HEAD equality safety; refuse `auto-merge` on missing/stale/unclassified/human-only scenarios, out-of-scope edits, open findings, waivers, or limit raises.
- 7.3 `tests/govkit-slow/complete-merge.test.mjs`: add red-first completion tests proving `auto-merge` passes only with affirmative proof + clean Gate 6 + low/low, and fails closed on missing/stale proof, human-only scenarios, out-of-scope tasks, changed merge candidate, or open findings.
- 7.4 `tests/govkit-slow/delivery-gates.test.mjs`: align delivery-gate assertions with Gate 6/7 affirmative proof and mechanical floors.
- 7.5 `tests/govkit-slow/open.test.mjs`: align open/hold completion assertions with Gate 7 `auto-merge` and `owner-accept`.
Proof: `node --test tests/govkit-slow/complete-merge.test.mjs tests/govkit-slow/delivery-gates.test.mjs tests/govkit-slow/open.test.mjs` passes.
Where: a worker
Profile: strong-executor: owns merge-gate safety, affirmative proof enforcement, and `complete-core.mjs` boundary extraction

### 8. Rewrite `planning.md` as additive-reveal card together with `render.mjs`, `action.mjs`, and direct render/start tests
Realizes: Planning runs in two code-rendered phases; Every path leaves the same trace
Write: `govkit/cards/planning.md`, `govkit/bin/lib/render.mjs`, `govkit/bin/render.mjs`, `govkit/bin/lib/action.mjs`, `tests/govkit/render.test.mjs`, `tests/govkit/inputs.test.mjs`, `tests/govkit-slow/action-intent.test.mjs`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/lib/gates-core.mjs`, `govkit/bin/lib/place-state.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 8.1 `govkit/cards/planning.md`: replace the 4-way projected card with the compact additive-reveal card (`Intent View` before Gate 0; `Expanded View` after Gate 0 with Intent locked-by-default) using `govkit advance <name>`, shrinking file bytes strictly below 12,576 B.
- 8.2 `govkit/bin/lib/render.mjs`: replace 4-way `projectPlanning` with additive-reveal `Intent View` and `Expanded View` (`--view intent|expanded`, `--delta` for same-session continuation, full combined once for fresh session).
- 8.3 `govkit/bin/render.mjs`: wire `--view` and `--delta` CLI flags while staying under `code-limits.txt`.
- 8.4 `govkit/bin/lib/action.mjs`: wire `start planning` and `next` to additive-reveal views and `gates-core.mjs` (retiring `simple` branches at `action.mjs:1053,1079`) while staying under `code-limits.txt`.
- 8.5 `tests/govkit/render.test.mjs`: update view/projection assertions to prove Intent View, Expanded View, same-session delta, and fresh-session full view.
- 8.6 `tests/govkit/inputs.test.mjs`: update planning start-input assertions for additive-reveal views.
- 8.7 `tests/govkit-slow/action-intent.test.mjs`: update intent/Gate 0 start assertions for 1-line projected gate trace and additive-reveal views.
Proof: `node --test tests/govkit/render.test.mjs tests/govkit/inputs.test.mjs tests/govkit-slow/action-intent.test.mjs` passes with planning.md strictly under 12,576 bytes.
Where: a worker
Profile: high.planner: authors final additive-reveal planning.md wording under kit-text byte limits alongside its renderer and direct tests

### 9. Update review/completion cards, kit rules, preamble, and regenerate `AGENTS.md` last
Realizes: A rating follows the facts; The ratings decide which steps are done; Planning runs in two code-rendered phases; A change reaches the default branch only on the owner's yes; The owner accepts what they can observe; The owner is stopped only to approve what is wanted, to approve the plan and to accept the change; Everything written is checked at least once, and the ledger attests to it
Write: `govkit/cards/plan-review.md`, `govkit/cards/delivery-review.md`, `govkit/cards/completion.md`, `govkit/rules/ratings.md`, `govkit/rules/always.md`, `govkit/rules/findings.md`, `govkit/rules/follow-ups.md`, `govkit/preamble/findings-route.md`, `AGENTS.md`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/render.mjs`, `govkit/text-limits.txt`
Verify: structural
Actions: none
- 9.1 `govkit/cards/plan-review.md`: align with Gate 3 and provisional task-readiness signals (`>5` steps, `>4` files, `~60k` tokens).
- 9.2 `govkit/cards/delivery-review.md`: align with Gate 6 scope-fit check against `change.md` when Gate 3 returned `none`.
- 9.3 `govkit/cards/completion.md`: direct agent hand-off to `govkit advance` at Gate 7 without repeating command-owned merge/report mechanics.
- 9.4 `govkit/rules/ratings.md`: add concrete middle/high risk anchors (agent instructions, review/approval sequencing), protected floors, and one-way ratchet.
- 9.5 `govkit/rules/always.md`: replace four named paths with Gates 0–7, mechanical floors, and `govkit advance`.
- 9.6 `govkit/rules/findings.md`: state separate plan/delivery/execution round counting and necessity-before-escalation criteria.
- 9.7 `govkit/rules/follow-ups.md`: add concise cross-reference to the necessity check in `govkit rule findings` (zero prose duplication).
- 9.8 `govkit/preamble/findings-route.md`: align open-finding stop wording across both `govkit advance` and every compatibility route BEFORE regenerating `AGENTS.md`.
- 9.9 `AGENTS.md`: regenerate the managed static block LAST via `node govkit/bin/render.mjs --static`, update the `end with route` line to `govkit advance`, and clean stale capability-count text.
Proof: `node --test tests/govkit/framework.test.mjs` passes with regenerated static block and valid cards/rules.
Where: a worker
Profile: high.planner: authors final wording of core cards, rules, preamble, and regenerated AGENTS.md under kit-text placement rules

### 10. Update templates, remove temporary `WAYS` alias, and ratchet both `text-limits.txt` and `start-limits.txt`
Realizes: A rating follows the facts; Every path leaves the same trace; Planning runs in two code-rendered phases
Write: `govkit/records/change.md`, `govkit/records/items.md`, `govkit/bin/lib/plan.mjs`, `govkit/bin/lib/text-size.mjs`, `govkit/text-limits.txt`, `govkit/start-limits.txt`, `tests/govkit-slow/hand-packets.test.mjs`
Read: `govkit/docs/placement.md`, `capabilities/kit-text.md`, `govkit/bin/text-limits.mjs`, `tests/govkit/text-limits.test.mjs`
Verify: command
Actions: none
- 10.1 `govkit/records/change.md`: replace Phase 1 and stale `Where here` wording with pre-Gate-0 ratings and one-way ratchet guidance.
- 10.2 `govkit/records/items.md`: replace `simple or in-place` wording with low-risk localized proof-only guidance.
- 10.3 `govkit/bin/lib/plan.mjs`: remove the temporary `WAYS` compatibility export now that all callers use `gates-core.mjs`.
- 10.4 `govkit/bin/lib/text-size.mjs`: measure `planning/intent` and `planning/expanded` for both limit lists.
- 10.5 `govkit/text-limits.txt`: update planning stage keys and run `node govkit/bin/text-limits.mjs --lower`.
- 10.6 `govkit/start-limits.txt`: update planning start-limit keys and verify `node govkit/bin/text-limits.mjs --check` exits 0.
- 10.7 `tests/govkit-slow/hand-packets.test.mjs`: align packet expectations with updated templates and gate-based rendering.
Proof: `node --test tests/govkit/text-limits.test.mjs tests/govkit-slow/hand-packets.test.mjs` passes with clean text-limits and start-limits checks.
Where: a worker
Profile: high.planner: finalizes template wording and measured byte ratchets across both limit files

### 11. Update maintained policy and user guidance under `govkit/docs/`
Realizes: A rating follows the facts; The ratings decide which steps are done; Planning runs in two code-rendered phases; A change reaches the default branch only on the owner's yes
Write: `govkit/docs/ratings-policy.md`, `govkit/docs/action-command.md`, `govkit/docs/completion.md`, `govkit/docs/hand-over.md`
Read: `govkit/rules/ratings.md`, `govkit/bin/lib/advance.mjs`, `govkit/bin/lib/complete.mjs`, `govkit/docs/placement.md`
Verify: structural
Actions: none
- 11.1 `govkit/docs/ratings-policy.md`: replace the four named paths with Gates 0–7, protected-surface floors, concrete middle/high anchors, and the one-way post-Gate-0 ratchet.
- 11.2 `govkit/docs/action-command.md`: document `govkit advance <name>`, `Govkit-Gate:` trailers, and compatibility adapters.
- 11.3 `govkit/docs/completion.md`: document Gate 7 `auto-merge` (low risk + low reach + affirmative proof + intent fit) vs `owner-accept`.
- 11.4 `govkit/docs/hand-over.md`: align Gate 3/6 isolated review dispatch and additive-reveal planning hand-over.
Proof: `node --test tests/govkit/framework.test.mjs` passes and no maintained doc in govkit/docs/ prescribes the retired four named paths.
Where: a worker
Profile: executor: straightforward documentation alignment to already-settled rules and commands

### 12. Expose human-readable `govkit framework [gates|cards|rules|records|profiles]` inspector
Realizes: The ratings decide which steps are done; Every path leaves the same trace
Write: `govkit/bin/lib/framework-core.mjs`, `govkit/bin/lib/framework.mjs`, `govkit/bin/govkit.mjs`, `tests/govkit/framework.test.mjs`
Read: `govkit/config/gates.yaml`, `govkit/bin/lib/gates-core.mjs`, `tests/govkit/code-limits.txt`
Verify: command
Actions: none
- 12.1 `tests/govkit/framework.test.mjs`: add red-first tests proving `assemble()` renders `# Gates` directly from `govkit/config/gates.yaml` and `govkit framework [gates|cards|rules|records|profiles]` prints the full kit or the requested slice readably.
- 12.2 `govkit/bin/lib/framework-core.mjs`: add pure `gateSections(gatesYaml)` renderer formatting Gates 0–7, floors, thresholds, and recordkeeping rules as readable Markdown under `# Gates`.
- 12.3 `govkit/bin/lib/framework.mjs`: include `# Gates` from `govkit/config/gates.yaml` in `assemble(root)` and support slice selection (`gates`, `cards`, `rules`, `records`, `profiles`).
- 12.4 `govkit/bin/govkit.mjs`: wire `govkit framework [gates|cards|rules|records|profiles]` into CLI dispatch and usage help.
Proof: `node --test tests/govkit/framework.test.mjs tests/govkit/code-boundaries.test.mjs` passes.
Where: a worker
Profile: executor: extends existing framework.mjs assembler with a pure # Gates formatter and CLI command

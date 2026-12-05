# Trace: which clause each part serves

The constitution asks that every card, rule, command and template serve a
clause. This table holds that trace, so the cards and rules need not cite
clauses. No agent loads it; it is for checking the kit.

| Clause | Served by |
|---|---|
| 1 Only the owner's decision is authority | `rules/always.md` 1; the `authority` line of `records/header.md` |
| 2 Three owner stops | the `Stop` steps `approve-intent` and `approve-meaning` of `cards/planning.md`, and `accept` of `cards/completion.md` |
| 3 A change to protected meaning needs approval | `rules/findings.md`; `cards/planning.md`, `settle-findings`; `records/plan-ledger.md, approval` |
| 4 Waivers are recorded as waivers | `records/plan-ledger.md, completion`, "Waived" |
| 5 The owner is asked as little as possible | the `Ask` lines of the cards; `rules/follow-ups.md`, "The owner decides, once" |
| 6 Every recommendation rests on research | `rules/research.md`; `records/research.md`; `cards/planning.md`, `plan-research` and `conduct-research`; "Research relied on" in `records/plan.md`; `cards/plan-review.md`, `research-sufficient` and `research-covers` |
| 7 Minimum sufficiency | `cards/planning.md`, `shape-items`, and the "left out" part of `approve-intent` and `approve-meaning`; `cards/plan-review.md`, `meaning-sound`; `records/plan-ledger.md, plan-review`, "Meaning sound" |
| 8 A wanted item is one outcome | `cards/planning.md`, `shape-items` and `develop-meaning`; `records/items.md`, "Why", "What changes" and "Not included" |
| 9a The intent says what can be done next | `cards/planning.md`, `order`; "Depends on" in `records/items.md` |
| 9 The owner approves a plain summary of what is recorded | `cards/planning.md`, `approve-intent`, `approve-meaning` and `write-meaning`; "Shown to the owner" in `records/governance-ledger.md, approval` and `records/plan-ledger.md, approval`; `records/plan.md`, Meaning; the check fingerprint on owner routes in `bin/lib/action.mjs` |
| 10 Everything written is checked, and the ledger attests to it | `cards/plan-review.md`; `cards/delivery-review.md`; `records/plan-ledger.md`, plan-review, recheck and delivery-review; the re-check rule in `rules/independent-review.md`; the route gate in `bin/lib/record-cmd.mjs` |
| 11 The plan is reviewed as hard as the change deserves | `cards/plan-review.md`; the sections per level in `records/plan-ledger.md, plan-review`; the Review and Why lines in `records/plan.md`; `rules/independent-review.md`; `bin/lib/level.mjs` |
| 12 The delivery is checked mechanically, then reviewed | `bin/lib/deliver.mjs` (`govkit deliver-check`); `cards/delivery-review.md`; Proofs run and Mechanical check in `records/plan-ledger.md, delivery-review`; `rules/independent-review.md` |
| 13 Review in proportion | `rules/independent-review.md` (the factors, who may raise or lower); `govkit level` in `bin/lib/level.mjs`; `cards/plan-review.md`, `level-right`; `config/model-roles.yaml` |
| 14 Separate contexts where they save | `cards/execute.md`; `cards/worker.md`; "Where" in `records/plan.md`; `cards/planning.md`, Notes |
| 15 Decisions, approvals and evidence are committed | `rules/always.md` 2; the one commit per route; `records/README.md` |
| 16 A complete record is the proof | every card's Records section; the templates |
| 17 Work happens on its own branch | `cards/planning.md`, `develop-meaning`; `cards/completion.md`, route `accepted` |
| 18 Completion is observable | `cards/completion.md`; `records/plan-ledger.md, completion`, "Scenarios" and "Integrated" |
| 19 Records are safe to keep | nothing yet (owner: no check for now) |
| 20 Document what governs | `records/capability.md`, Requirements; `standards/documentation.md`; "Documentation" in `records/plan.md` |
| 21 A requirement lives in one capability | `cards/planning.md`, `scope`; the "Capability" sections of `records/items.md` |
| 22 Findings are settled where raised | `rules/findings.md` |
| 23 Noticed work becomes a follow-up | `rules/always.md` 3; `rules/follow-ups.md`; `records/follow-ups.md` |
| 24 The kit applies to protected meaning | `rules/always.md` 4 |

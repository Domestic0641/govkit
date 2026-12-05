# Trace: which requirement each part serves

Every card, rule, command and template must serve a requirement of one of
the kit's capabilities (`capabilities/`). This table holds that trace, so the
cards and rules need not cite requirements. No agent loads it; it is for
checking the kit.

| Requirement | Served by |
|---|---|
| `owner-approvals`: Only the owner's words are authority | `rules/always.md` 1; the `authority` line of `records/header.md` |
| `owner-approvals`: The owner is stopped three times, and otherwise only when needed | the `Stop` steps `approve-intent` and `approve-meaning` of `cards/planning.md`, and `accept` of `cards/completion.md` |
| `owner-approvals`: A change to what the owner approved needs the owner's approval | `rules/findings.md`; `cards/planning.md`, `settle-findings`; `records/plan-ledger.md, approval` |
| `owner-approvals`: A waiver is recorded as a waiver | `records/plan-ledger.md, completion`, "Waived" |
| `owner-approvals`: The owner is stopped three times (several things asked in one stop); Every ask can be answered with one word | the `Ask` lines of the cards; `rules/follow-ups.md`, "The owner decides, once" |
| `research`: all three requirements | `rules/research.md`; `records/research.md`; `cards/planning.md`, `plan-research` and `conduct-research`; "Research relied on" in `records/plan.md`; `cards/plan-review.md`, `research-sufficient` and `research-covers` |
| `planning`: A wanted item is one outcome; `owner-approvals`: The minimum is shown before the approval | `cards/planning.md`, `shape-items`, and the "left out" part of `approve-intent` and `approve-meaning`; `cards/plan-review.md`, `meaning-sound`; `records/plan-ledger.md, plan-review`, "Meaning sound" |
| `planning`: A wanted item is one outcome | `cards/planning.md`, `shape-items` and `develop-meaning`; `records/items.md`, "Why", "What changes" and "Not included" |
| `planning`: The owner is told what can be done next; The wanted items are one set | `cards/planning.md`, `order`; "Depends on" in `records/items.md` |
| `owner-approvals`: An approval is a plain summary; What is recorded as approved is what was shown | `cards/planning.md`, `approve-intent`, `approve-meaning` and `write-meaning`; "Shown to the owner" in `records/governance-ledger.md, approval` and `records/plan-ledger.md, approval`; `records/plan.md`, Meaning; the check fingerprint on owner routes in `bin/lib/action.mjs` |
| `review`: Everything written is checked at least once, and the ledger attests to it | `cards/plan-review.md`; `cards/delivery-review.md`; `records/plan-ledger.md`, plan-review, recheck and delivery-review; the re-check rule in `rules/independent-review.md`; the route gate in `bin/lib/record-cmd.mjs` |
| `review`: The plan is reviewed as hard as the change deserves | `cards/plan-review.md`; the sections per level in `records/plan-ledger.md, plan-review`; the Review and Why lines in `records/plan.md`; `rules/independent-review.md`; `bin/lib/level.mjs` |
| `review`: The delivery is checked mechanically, then reviewed against the plan; A fresh reviewer sees the work | `bin/lib/deliver.mjs` (`govkit deliver-check`); `cards/delivery-review.md`; Proofs run and Mechanical check in `records/plan-ledger.md, delivery-review`; `rules/independent-review.md` |
| `review`: Review is in proportion | `rules/independent-review.md` (the factors, who may raise or lower); `govkit level` in `bin/lib/level.mjs`; `cards/plan-review.md`, `level-right`; `config/model-roles.yaml` |
| `work-contexts`: Tasks are carried out where it costs least | `cards/execute.md`; `cards/worker.md`; "Where" in `records/plan.md`; `cards/planning.md`, Notes |
| `records`: Decisions, approvals and evidence are committed | `rules/always.md` 2; the one commit per route; `records/README.md` |
| `records`: A complete record is what lets an action go on; A command checks a record's form; The command writes what it already knows; `planning`: Each task says what it serves and how it will be shown | every card's Records section; the templates |
| `work-contexts`: A change's work is kept on its own branch; `completion`: A change reaches the default branch only when the owner accepts it | `cards/planning.md`, `develop-meaning`; `cards/completion.md`, route `accepted` |
| `completion`: The owner accepts what they can observe; Acceptance changes the requirements exactly as the items say | `cards/completion.md`; `records/plan-ledger.md, completion`, "Scenarios" and "Integrated" |
| `records`: Records are safe to keep | nothing yet (owner: no check for now) |
| `records`: What governs is written once | `records/capability.md`, Requirements; `standards/documentation.md`; "Documentation" in `records/plan.md` |
| `planning`: A requirement lives in one capability | `cards/planning.md`, `scope`; the "Capability" sections of `records/items.md` |
| `review`: Findings are settled where they are raised | `rules/findings.md` |
| `planning`: Every opportunity to improve is offered as a follow-up | `rules/always.md` 3; `rules/follow-ups.md`; `records/follow-ups.md` |
| `owner-approvals`: The kit governs changes to what the project must do | `rules/always.md` 4 |
| `planning`: Nothing exists before the owner's yes; A plan says what else was considered and what it assumes | `govkit record new <name> plan` (drafts in `.govkit/drafts/`) and `govkit open` in `bin/lib/action.mjs`; the sections Simpler alternatives considered and Risks and assumptions in `records/plan.md` |

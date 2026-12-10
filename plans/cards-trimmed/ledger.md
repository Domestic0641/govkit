# Plan ledger: cards-trimmed

---

entry: 1
kind: approval
record: plan-ledger
plan: cards-trimmed
action: planning
route: plan written
date: 2026-12-10
session: afb4bd72-0d5a-4c1c-a225-baadc9159aec
authority: yes and please incoprorate the idea from : Small, self-contained tasks for cheap executors sot hat the tasks can be delegated as much as possible to terra medium
base: 70d902fc3
summary: Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and workflow tran
approved: meaning
checked: 2026-12-10T22:53:06.609Z
recorded: 2026-12-10T22:53:19.385Z

## Approved
The Meaning part of plans/cards-trimmed/plan.md as checked (fingerprint b9d081aa9229).
## Shown to the owner
### How it will be built

- Trim all six action cards (`planning`, `plan-review`, `execute`, `delivery-review`, `completion`, `worker`) to keep only the judgment, schema, and workflow transitions each action needs, cutting their combined size by more than half (from ~53.9 KB on `main` to ~22–24 KB).
- Add the five small missing reminders to command output first (Paseo agent ID / host fallback for model changes, `level in-place` backtick/manual-look reminder, `hand again`/`hand stop` commands in timed checks before 1 hour, profile-grouped short-start `execute` hint, and `completion` finish relay/non-closure reminder), then remove their card prose.
- Replace the four identical copies of the "worker that is out" block with one new shared rule (`workers`, ~1.0–1.2 KB) referenced by the four actions that hand off workers, and move the one-sentence incomplete-research caveat from the planning card into the shared `research` rule (+~131 B).
- Keep only the 22 no-evidence sentences that cannot live in a command, record template, or shared rule (10 required review step headers, 8 completion/worker safety rules, 4 unique planning path commands) — trimming repeated rationale from `merge-on-yes` — and cut the 2 redundant ones.
- Verify the trimmed cards with schema, size-limit, card/render, and command tests plus four targeted live checks (`planning`, `execute` + `workers` rule, `plan-review`/`delivery-review`, and `completion`; 1 setup run + 3 counted runs each, 12 counted runs total, $12 cost cap), and lower `govkit/text-limits.txt` to the new measured sizes.

### What changes where

| Part | Where | What changes |
|---|---|---|
| `planning.md` | Procedure & Notes (26,577 B → ~10.8–11.4 KB) | Cut command restatements, duplicate rule prose, and the worker-out and profile Notes blocks; keep all Phase/When fields and unique path invocations; add `Ref: rules \`workers\`` |
| `plan-review.md` | `read-plan`, `level-right`, Notes (7,160 B → ~3.0–3.2 KB) | Cut command restatements, legacy `Review:` line notes, unused independent-review note, and pasted worker-out block; add `Ref: rules \`workers\`` |
| `execute.md` | `read-tasks`, `hand-tasks`, Notes (6,058 B → ~1.7–2.0 KB) | Cut command restatements, false parallel-task split line, and pasted worker-out block; keep sequential batching and retry cap; add `Ref: rules \`workers\`` |
| `delivery-review.md` | `read-delivery`, `stays-within-plan`, Notes (6,862 B → ~3.0–3.3 KB) | Cut command restatements and pasted worker-out block; preserve unconditional `tests-and-documents`; add `Ref: rules \`workers\`` |
| `completion.md` | `read-evidence`, `merge-on-yes`, `apply-delivered`, Notes (4,963 B → ~2.2–2.5 KB) | Cut command mechanics in Notes and repeated rationale on `merge-on-yes`; keep scenario-evidence blocked criterion, acceptance summary parts, simple-work `merge-on-yes` command, and no-hand-apply/no-reopen rules |
| `worker.md` | `read-packet`, `do-unit`, Notes (2,319 B → ~1.4–1.6 KB) | Cut prose duplicated by packets and templates (including duplicate `Actions:` line); keep fresh-context, proof-running, and formatter-scope rules |
| `new: govkit/rules/workers.md` | New shared rule (0 B → ~1.0–1.2 KB) | Single home (`Applies: pasted`) for worker-out turn ending, permission-pause caveat, stuck-vs-moving judgment, and open-owner-question handling |
| `govkit/rules/research.md` | Use of research in decisions (3,066 B → ~3,197 B) | Receive the one-sentence incomplete-research caveat moved from `planning.md` Notes |
| Five command modules | `models.mjs`, `level.mjs`, `hand.mjs`, `action.mjs`, `complete.mjs` | Add the five small missing reminders to command output so card prose can be removed cleanly |
| `govkit/text-limits.txt` | Card, stage, and rule entries | Lower all six card files and shrunken rendered stages with `--lower`; add `file rules/workers.md` and raise `file rules/research.md` |

### Simpler alternatives considered

- **Only deduplicate the "worker that is out" block:** leaves ~30 KB of duplicate and command-restating prose across all six cards, failing the item's outcome of cutting each card to under half its size.
- **Leave the five missing command reminders in prose:** violates `kit-text` R1 ("a command does or checks it before a sentence states it") and leaves avoidable text in the cards and `workers` rule.

### Risks and assumptions

- Assumes: `govkit/install-manifest.txt` already includes `rules`, so `govkit/rules/workers.md` is released with no installer change (checked: research report 2 read `install.mjs` and `install-manifest.txt`).
- Assumes: `framework.mjs`, `render.mjs`, and `check-cards.mjs` discover and serve a new rule in `govkit/rules/` automatically when referenced by step `Ref: rules` (checked: research report 2 read `framework.mjs`, `render.mjs`, and `govkit.mjs`).
- Assumes: No code parses the prose inside the four "worker that is out" Notes blocks (checked: research report 3 scanned `govkit/bin/` and `tests/govkit/`).
- Risk: Trimming a card could drop a step label, `Phase`/`When` field, or `Ask:` heading that `render.mjs`, `action.mjs`, or `check-cards.mjs` depends on → All schema metadata is preserved verbatim, `check-cards.mjs` and the card/render/packet tests run on the trimmed cards, and the four targeted live checks verify real agent execution.
- Risk: Adding the five command reminders could break existing exact-output assertions in tests → Update only the affected command tests and run the targeted test files for those five modules.
- Risk: Adding `Ref: rules \`workers\`` to a step could increase a rendered compact/whole variant even as raw files shrink → Measure every raw file and rendered stage with `node govkit/bin/text-limits.mjs` after edits and lower all shrunken entries in the same change.

### The ratings

- Risk: middle: Trims all six action cards, adds five small missing reminders to command output, and moves shared guidance into rules; cutting needed guidance could cause agents to drift, though changes are reversible and verified by schema checks, tests, and four targeted live checks.
- Openness: middle: Audit reports 105 and 106 give verdicts, and the owner settled the four design choices (updating the five missing command messages, adding rules/workers.md and moving the research caveat, keeping only proven no-evidence sentences, and running four targeted live checks).
- Reach: high: Touches all six action cards, two shared rules (new workers.md and research.md), five command modules for missing reminders, text-limits.txt, documentation pointers, and card/render/command/limit tests across the kit.

After your yes: the plan's tasks are written, a fresh reviewer reviews it and looks for a better way, then it is built and checked, and you are asked to accept it.

### What this does to the size of kit text

- All kit text: 28229 words now, 23893 words planned (−4336 words, −15.4%)
- govkit/cards/planning.md: 4530 words now, 2434 words planned (−2096 words, −46.3%)
- govkit/cards/plan-review.md: 1193 words now, 470 words planned (−723 words, −60.6%)
- govkit/cards/execute.md: 1060 words now, 425 words planned (−635 words, −59.9%)
- govkit/cards/delivery-review.md: 1129 words now, 493 words planned (−636 words, −56.3%)
- govkit/cards/completion.md: 814 words now, 445 words planned (−369 words, −45.3%)
- govkit/cards/worker.md: 390 words now, 341 words planned (−49 words, −12.6%)
- govkit/rules/workers.md: 0 words now, 146 words planned (+146 words, new)
- govkit/rules/research.md: 520 words now, 546 words planned (+26 words, +5.0%)

Removed to pay for it:
- govkit/cards/planning.md: "the owner's request in their words when there is one … the research entries the summaries show to be relevant." (144 words)
- govkit/cards/planning.md: "A clear request goes straight on. With no request, the work is for items that exist." (16 words)
- govkit/cards/planning.md: "Before the report, this session reads only what the request and the records name … and what holds while a question to the owner is open." (138 words)
- govkit/cards/planning.md: "For simple work and for work done in place this is the one ask the work gets." (17 words)
- govkit/cards/planning.md: ""What comes next" holds the recommendation … and each known action needing a yes." (60 words)
- govkit/cards/planning.md: "Also at this stop: the inputs list "Offered follow-ups to put to the owner" … When there are none, say nothing." (87 words)
- govkit/cards/planning.md: "The planner writes in the change's folder, where nothing is committed until the plan is recorded." (16 words)
- govkit/cards/planning.md: "Each call says which profile the work calls for … the ask on the plan opens with those decisions." (120 words)
- govkit/cards/planning.md: "Does every part listed stay within what the item says changes … nothing is built before the yes that path calls for." (104 words)
- govkit/cards/planning.md: "The check cannot tell whether the plan stays inside the item … show it and do what the check says." (147 words)
- govkit/cards/planning.md: "It exits 0, prints the text to put to the owner, and stores the fingerprint of what they will be shown. It runs before the tasks are written, and says so." (31 words)
- govkit/cards/planning.md: "It makes the branch and worktree and moves the plan draft and the drafts there … nothing else exists but what the route leaves a planner to answer from (Notes)." (116 words)
- govkit/cards/planning.md: "Tell the owner in one line that the plan is being reviewed and that they are asked next, on the reviewed plan." (22 words)
- govkit/cards/planning.md: "This is the one ask on a plan with no design choice … has a fresh reviewer read the plan again." (75 words)
- govkit/cards/planning.md: "A report that stopped at its budget or was blocked does not support an intent or a meaning unless the owner has seen that it did." (26 words)
- govkit/cards/planning.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/planning.md: "The session's profile: govkit level names the profile the work calls for … the new session owns the change (rule 6)." (550 words)
- govkit/cards/plan-review.md: "The reviewer is told whether the owner has approved the plan yet … and judge each by the same criteria." (74 words)
- govkit/cards/plan-review.md: "For a plan with a Review line, confirm its level." (10 words)
- govkit/cards/plan-review.md: "Run govkit record new <plan> plan-review. … and the entry is written to the capability ledger." (213 words)
- govkit/cards/plan-review.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/execute.md: "The build starts only after the owner's yes that the work's way calls for … until planning has put the reviewed plan to the owner and recorded their yes." (71 words)
- govkit/cards/execute.md: "It does not wait for the worker: tell the owner the worker's name and the expected time it printed … and what holds while a question to the owner is open." (80 words)
- govkit/cards/execute.md: "Split them further only for tasks that can run at the same time, or for a gain in time, cost or quality; the evidence states it." (26 words)
- govkit/cards/execute.md: "The planner may run this action here or hand it whole to an executor in a fresh context, which returns the evidence entries and findings and none of its working detail." (31 words)
- govkit/cards/execute.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/delivery-review.md: "Starting this action runs the proofs and the project's check (up to their limits) unless the code is unchanged since they ran." (22 words)
- govkit/cards/delivery-review.md: "The command runs the mechanical check when this action starts … Notes alone allow passed." (189 words)
- govkit/cards/delivery-review.md: "A worker that is out: after a hand-over, made by your command or by a route … and names the command that waits for the worker: run it." (430 words)
- govkit/cards/completion.md: "the work is merged on the owner's yes to what is wanted, the one ask simple work gets, and the owner is not asked again. Show the owner the report the command prints, and run every later command from the main folder its last line names." (46 words)
- govkit/cards/completion.md: "Run every later command from the main folder the route's last line names, and close nothing yourself: this session stays for the owner." (23 words)
- govkit/cards/completion.md: "Every check runs before the owner is asked … the owner's reasons are written as findings." (313 words)
- govkit/cards/worker.md: "A plan-review packet lists the steps to do; do those." (10 words)
- govkit/cards/worker.md: "A task: the actions on its "Actions:" line are approved work, and a task without the line has none." (19 words)
- govkit/cards/worker.md: "A review: run no test. Judge a proof's size by reading it; the mechanical check is the proof of record." (20 words)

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
## Follow-ups read
- govkit-bin-text-limits-mjs-exits-0-even-20261210 · govkit/bin/text-limits.mjs exits 0 even when kit-text entries are over, under, missing, or stale (open when the Meaning was checked)
- the-plan-check-could-list-every-size-lim-20261209 · The plan check could list every size-limit line a planned edit of kit text will raise, the printed-card lines included, since a plan's proof counts the files and misses the cards as printed (open when the Meaning was checked)
- the-kit-text-requirements-reach-the-plan-20261209 · The kit-text requirements reach the planner only once the plan names kit text, after the proof rows are first written (open when the Meaning was checked)
- the-ask-on-a-kit-text-plan-counts-growth-20261209 · The ask on a kit-text plan counts growth by file size, so prose no agent is shown can pay for text every planner reads (open when the Meaning was checked)
- govkit-design-md-how-guidance-is-deliver-20261209-2 · `govkit/design.md`, "How guidance is delivered", names only the two older requirements of kit-text as binding (open when the Meaning was checked)
- count-a-removal-s-words-the-same-way-as-20261209 · Count a removal's words the same way as a file's (or drop `>` quote markers from both), so a removed quoted block does not leave the planned-after count slightly too high (open when the Meaning was checked)

# Rendered `idea.intent` card against B1b's accepted card

**Rendered:** `evidence/idea-intent-card.md`, from `node openspec-kit2/bin/render.mjs idea.intent` (501 lines).
**Reference:** archive `2026-10-29-runtime-card-efficiency`, `cards/baseline-v2.md` with H1's, H5's and H6's edits, as `cards/h1.md`, `h5.md` and `h6.md` show them. `h6.md` already carries H6's template edits; the H1 and H5 edits are checked below. Every hunk of `diff cards/h6.md idea-intent-card.md` (50 hunks) is listed once, by the line it starts on in the reference (R) and in the card (C). Classes are AE9's: **slot**, **adopted** (wording changed since B1b, with its `framework.md` line), **card-only** (text with no source, left out, owner decision 2), **notes** (owner decision 3), **layout**.

## The three confirmations

| What | Renders at | Source line |
| --- | --- | --- |
| H1 decision boundary, before approval | C40 (step 2, `develop-objective`): "Decide everything inside the owner's stated outcome and recommend a default for it; ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures. Once the objective is clear, run `review-objective` and present one finished objective…" | `framework.md` 172 |
| H1 decision boundary, after approval | C49 and C57 (steps 4 and 5): the approved shape is the limit of a correction without a stop; a difference "whose outcome, boundaries, done items or measures differ" returns to the approval | `framework.md` 180, 186 |
| Proportional row 3 rule | C38 (step 1, `read-context`): "Read in full, with their scenarios, the specs and changes the objective rests on, …; for a very large spec, read the requirements that match the objective with their scenarios, and say so." | `framework.md` 170 |
| Row 15 fix | C171: `outcome: answered \| stopped at the budget \| blocked  (answered reports only; leave this line out when kind is supplied)` | `templates/research/report.md`, task 4.3 |
| H5, no step legend | The card has no "How to read a step" section | topic `how-to-read-a-step` (`framework.md` 102) is not rendered |
| H6, templates without comments | `grep -c '<!--'` of the card finds only the six slots (run block, open items and four facts) | `check-framework.mjs` |

## Every difference

| R | C | Difference | Class | Source / reason |
| --- | --- | --- | --- | --- |
| 1–18 | 1 | The opening sentence and the whole Run block: target, evidence, base, date, session, entry paths, header, open items, no-commit | slot | `<!-- slot: run block -->`; the action command fills it |
| 28–31 | 11–14 | The four How-to-work lines are the topic's own wording | adopted | `framework.md` 85 (`how-to-work`) |
| – | 16–22 | New `## Open items` section ending How to work this action: the `<!-- slot: open items -->` slot, then the `open-items` topic's Summary and "(full rule: `open-items`, under Rules in full)" (owner decision 8, second read, finding L2). B1b's card had the topic as a line of the always-on list and a section under its rules | slot; layout | `framework.md` 137 (`open-items`); the slot is filled by the action command (S3) |
| 32–55 | – | "How to read a step": step types and fields legend | card-only | H5 removed it; topic `how-to-read-a-step` (`framework.md` 102) is not on a card (design D5) |
| 59 | – | Lead-in "Read these before step 1…" | card-only | no source |
| 59 | 26 | The fixed line "Each rule is given in full under Rules in full below." opens the always-on list | layout | renderer text, like a section heading (design D5, owner decision 8, finding L1) |
| 60–66, 68 | 28–34 | One line per always-on item, `**<title>** (\`<id>\`): <text>`: B1b's hand-written summaries became each topic's `Summary` and each rule's `Intent` (or its Statement's first sentence); the id is given once, after the title (finding L1); `open-items` is not in the list (finding L2) | adopted | topics at `framework.md` 24, 41, 55, 137, 71; rules 925 and 1854 |
| 67, 69 | – | `batching rule` and `batches and interruption` lines | card-only | schema text, not a framework rule; `findings-route` (71) states the batches text and `owner.requests` (1854) the batching rule for the agent (design D5) |
| – | 31, 32 | New lines `findings-route` and `routing.owner-messages`; `records.privacy` line moved from after `owner.requests` to before it | adopted | `framework.md` 71, 925; order follows the catalogue (layout for the move) |
| 73 | – | Lead-in "Seven steps, in order…" | card-only | no source |
| 75 | 38 | Step 1 wording: "Read in full, with their scenarios, the specs and changes the objective rests on, … for a very large spec, read the requirements that match…" | adopted | `framework.md` 170 |
| 77 | 40 | Step 2 gains the H1 decision-boundary sentences | adopted | `framework.md` 172 |
| 81–85 | 44–48 | Step 3 `Of` and `Against` lines come after `Ref` and `Produces` | layout | `stepLines` writes the fields in `serialize`'s order |
| 86 | 49 | Step 4 text: an overlap whose "outcome, boundaries, done items or measures differ", and the sequence-overlap paragraph (withdraw or split) | adopted | `framework.md` 180 |
| 90–92 | 53–54 | Step 4 `Ask`: "…; for an overlap with an item of another idea's sequence, withdraw this idea or split the work" | adopted | `framework.md` 180 |
| 93–94 | 55–58 | Step 5: `Mutates` and `Blocked if` order; "a correction inside the approved shape" for "a covered correction" | layout; adopted | `framework.md` 186 |
| 96–99 | 60–62 | Step 6 `Of`, `Against` after `Ref`, `Produces` | layout | as above |
| 102–103 | 64–66 | Step 7 `Mutates` after `Produces` | layout | as above |
| 107, 109 | 70, 72 | Records lines carry `· when: …` in place of "(only when evidence was supplied; a conditional record)" | adopted | `framework.md` 201, 203 (task 1.2) |
| 114, 157, 196 | 76, 118, 156 | Blank line at the top of a fenced template, and before the next heading | layout | `templateBody` trims the leading blank line |
| 171 | 132 | Ledger template `subject:` "…\| proposal and design" for "…\| meaning" | adopted | `templates/idea-ledger/review.md` 16 |
| 214 | 174 | Report template `## Answers`: the source date or version, and the exploratory or confirmatory label | adopted | `templates/research/report.md`, task 4.3 (AE11) |
| 234 | 194 | Blocked route: "See: `blocked-route`" for "Decided by: any `Blocked if` condition…" | layout | the renderer writes the default route's `See:` line, naming the preamble topic that states it (design D5); `framework.md` 24 states the route |
| 237–242 | 197 | Findings route: "See: `findings-route`" for its "Decided by" line | layout | the renderer writes the default route's `See:` line (design D5); `framework.md` 71 states the route |
| 239–242 | – | `# Notes` section | notes | owner decision 3; never rendered |
| 246–319 | 201–212 | Fact values: `idea.summary`'s value and stand-in list; `project.inventory`'s two parts and command output; `project.context`'s value; the spec-text command block | slot | `<!-- slot: fact <id> -->`; the command fills them |
| 246, 275, 277, 323, 327 | 201–223 | Fact headings, titles and Definition wording: "Project inventory", "Project context", "Spec text", "Idea summary"; Definition paragraphs; the helper `project-context` shown beside both facts it observes | adopted | `framework.md` 2298–2310 and the Facts catalogue |
| 275 | – | "Value, in two parts…" | card-only | B1b's per-run text with no source in `framework.md`; the helper line carries the content |
| 343–344 | – | "Read a spec's full text only through this command, and read all of its output…" | card-only | B1b's guardrail paragraph. Owner decision 7 ("ok f1c") withdrew D11: A3's proportional rule in step 1 replaced it, so the adopted `project.spec-text` Definition does not carry it |
| 348–349 | – | "Each rule is given once. Order: …" | card-only | no source |
| 352, 354 | 245, 247 | `blocked-route` Statement: an owner decision, permission or direction is asked only at a step whose `Stop` permits it; otherwise a blocker | adopted | `framework.md` 24 |
| 363 | 256 | `record-header` Statement: "through the `record-header` helper" | adopted | `framework.md` 55 |
| – | 260–263 | New `findings-route` rule section | adopted | `framework.md` 71 |
| 371 | 266–268 | `open-items` Statement, back under `# Rules in full` under the rule heading for `open-items`, with the topic text unchanged (the earlier "(now under `## Open items`, not under Rules in full)" move is undone): "unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4)" | adopted | `framework.md` 137 |
| 373–384, 386–391, 393–395 | – | The three "schema text" rule sections | card-only | as for lines 67 and 69 above |
| 373 | 270–272 | `routing.owner-messages` section | adopted | `framework.md` 925 |
| 397 | 282 | `owner.requests` heading drops "(always applies)"; text equal | layout | the heading is the catalogue title |
| 409–416 | 274–280 | `records.privacy` moved earlier | layout | see above |
| 435 | 312 | `planning.explore-stance` "In a review": "…, hidden coupling and reversibility" | adopted | `framework.md` 1014 |
| 604–616 | 491–501 | `review.isolation` rule | adopted | named by the `idea-ledger` review template's `## Isolation` text, so the renderer adds it (design D5, owner decision 6); not a difference from B1b |
| – | 483–490 | New `evidence.exploratory-vs-confirmatory` rule section | adopted | named by the `research/report.md` template's `## Answers` text (task 4.3), so the renderer adds it (design D5, owner decision 6) |

No difference is unclassified.

## Findings for the planner (owner decisions)

1. **`review.isolation` is named but not given.** Owner decision 6 (yes): a rule that a rendered template names is rendered in full. Delivered by task 7.1. The card now carries `review.isolation`, and also `evidence.exploratory-vs-confirmatory`, which the report template names.
2. **The row 3 sentences are gone.** Owner decision 7 ("ok f1c"): the full-text guardrail (B2, design D11) is withdrawn. A3's proportional rule in step 1 (C38) replaced B1b's guardrail, citing B1b report §4 and §6; the card carries no guardrail paragraph. Delivered by task 8.1; AE15 now checks that `framework.md` differs from base only by the D3 lines.

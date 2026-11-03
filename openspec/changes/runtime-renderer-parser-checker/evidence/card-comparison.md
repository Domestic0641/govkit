# Rendered `idea.intent` card against B1b's accepted card

**Rendered:** `evidence/idea-intent-card.md`, from `node openspec-kit2/bin/render.mjs idea.intent` (472 lines).
**Reference:** archive `2026-10-29-runtime-card-efficiency`, `cards/baseline-v2.md` with H1's, H5's and H6's edits, as `cards/h1.md`, `h5.md` and `h6.md` show them. `h6.md` already carries H6's template edits; the H1 and H5 edits are checked below. Every hunk of `diff cards/h6.md idea-intent-card.md` (50 hunks) is listed once, by the line it starts on in the reference (R) and in the card (C). Classes are AE9's: **slot**, **adopted** (wording changed since B1b, with its `framework.md` line), **card-only** (text with no source, left out, owner decision 2), **notes** (owner decision 3), **layout**.

## The three confirmations

| What | Renders at | Source line |
| --- | --- | --- |
| H1 decision boundary, before approval | C31 (step 2, `develop-objective`): "Decide everything inside the owner's stated outcome and recommend a default for it; ask the owner only about choices that would change the objective's shape: its outcome, boundaries, done items or measures. Once the objective is clear, run `review-objective` and present one finished objective…" | `framework.md` 172 |
| H1 decision boundary, after approval | C40 and C48 (steps 4 and 5): the approved shape is the limit of a correction without a stop; a difference "whose outcome, boundaries, done items or measures differ" returns to the approval | `framework.md` 180, 186 |
| Proportional row 3 rule | C29 (step 1, `read-context`): "Read in full, with their scenarios, the specs and changes the objective rests on, …; for a very large spec, read the requirements that match the objective with their scenarios, and say so." | `framework.md` 170 |
| Row 15 fix | C162: `outcome: answered \| stopped at the budget \| blocked  (answered reports only; leave this line out when kind is supplied)` | `templates/research/report.md`, task 4.3 |
| H5, no step legend | The card has no "How to read a step" section | topic `how-to-read-a-step` (`framework.md` 102) is not rendered |
| H6, templates without comments | `grep -c '<!--'` of the card finds only the five slots | `check-framework.mjs` |

## Every difference

| R | C | Difference | Class | Source / reason |
| --- | --- | --- | --- | --- |
| 1–18 | 1 | The opening sentence and the whole Run block: target, evidence, base, date, session, entry paths, header, open items, no-commit | slot | `<!-- slot: run block -->`; the action command fills it |
| 28–31 | 11–14 | The four How-to-work lines are the topic's own wording | adopted | `framework.md` 85 (`how-to-work`) |
| 32–55 | – | "How to read a step": step types and fields legend | card-only | H5 removed it; topic `how-to-read-a-step` (`framework.md` 102) is not on a card (design D5) |
| 59 | – | Lead-in "Read these before step 1…" | card-only | no source |
| 60–66, 68 | 18–25 | One line per always-on item: B1b's hand-written summaries became each topic's `Summary` and each rule's `Intent` (or its Statement's first sentence) | adopted | topics at `framework.md` 24, 41, 55, 137, 71; rules 925 and 1854 |
| 67, 69 | – | `batching rule` and `batches and interruption` lines | card-only | schema text, not a framework rule; `findings-route` (71) states the batches text and `owner.requests` (1854) the batching rule for the agent (design D5) |
| – | 22, 24 | New lines `findings-route` and `routing.owner-messages`; `records.privacy` line moved from after `owner.requests` to before it | adopted | `framework.md` 71, 925; order follows the catalogue (layout for the move) |
| 73 | – | Lead-in "Seven steps, in order…" | card-only | no source |
| 75 | 29 | Step 1 wording: "Read in full, with their scenarios, the specs and changes the objective rests on, … for a very large spec, read the requirements that match…" | adopted | `framework.md` 170 |
| 77 | 31 | Step 2 gains the H1 decision-boundary sentences | adopted | `framework.md` 172 |
| 81–85 | 35–39 | Step 3 `Of` and `Against` lines come after `Ref` and `Produces` | layout | `stepLines` writes the fields in `serialize`'s order |
| 86 | 40 | Step 4 text: an overlap whose "outcome, boundaries, done items or measures differ", and the sequence-overlap paragraph (withdraw or split) | adopted | `framework.md` 180 |
| 90–92 | 44–45 | Step 4 `Ask`: "…; for an overlap with an item of another idea's sequence, withdraw this idea or split the work" | adopted | `framework.md` 180 |
| 93–94 | 46–49 | Step 5: `Mutates` and `Blocked if` order; "a correction inside the approved shape" for "a covered correction" | layout; adopted | `framework.md` 186 |
| 96–99 | 51–53 | Step 6 `Of`, `Against` after `Ref`, `Produces` | layout | as above |
| 102–103 | 55–57 | Step 7 `Mutates` after `Produces` | layout | as above |
| 107, 109 | 61, 63 | Records lines carry `· when: …` in place of "(only when evidence was supplied; a conditional record)" | adopted | `framework.md` 201, 203 (task 1.7) |
| 114, 157, 196 | 67, 109, 147 | Blank line at the top of a fenced template, and before the next heading | layout | `templateBody` trims the leading blank line |
| 171 | 123 | Ledger template `subject:` "…\| proposal and design" for "…\| meaning" | adopted | `templates/idea-ledger/review.md` 16 |
| 214 | 165 | Report template `## Answers`: the source date or version, and the exploratory or confirmatory label | adopted | `templates/research/report.md`, task 4.3 (AE11) |
| 234 | 185 | Blocked route: "See: `blocked-route`" for "Decided by: any `Blocked if` condition…" | adopted | `framework.md` 24 (the default routes are named by rule) |
| 237–242 | 188 | Findings route: "See: `findings-route`" for its "Decided by" line | adopted | `framework.md` 71 |
| 239–242 | – | `# Notes` section | notes | owner decision 3; never rendered |
| 246–319 | 192–203 | Fact values: `idea.summary`'s value and stand-in list; `project.inventory`'s two parts and command output; `project.context`'s value; the spec-text command block | slot | `<!-- slot: fact <id> -->`; the command fills them |
| 246, 275, 277, 323, 327 | 192–214 | Fact headings, titles and Definition wording: "Project inventory", "Project context", "Spec text", "Idea summary"; Definition paragraphs; the helper `project-context` shown beside both facts it observes | adopted | `framework.md` 2298–2310 and the Facts catalogue |
| 275, 343–344 | – | "Value, in two parts…", "Read a spec's full text only through this command. Full text means the whole command output…" | card-only | B1b's per-run text with no source in `framework.md` (the archived design called it "card-only text"); the helper line and the step 1 rule carry the content |
| 348–349 | – | "Each rule is given once. Order: …" | card-only | no source |
| 352, 354 | 236, 238 | `blocked-route` Statement: an owner decision, permission or direction is asked only at a step whose `Stop` permits it; otherwise a blocker | adopted | `framework.md` 24 |
| 363 | 247 | `record-header` Statement: "through the `record-header` helper" | adopted | `framework.md` 55 |
| – | 251–254 | New `findings-route` rule section | adopted | `framework.md` 71 |
| 371 | 259 | `open-items`: "unless an open item routed to it is an owner question for that stop; then the stop asks it (schema §4)" | adopted | `framework.md` 137 |
| 373–384, 386–391, 393–395 | – | The three "schema text" rule sections | card-only | as for lines 67 and 69 above |
| 373 | 261–263 | `routing.owner-messages` section | adopted | `framework.md` 925 |
| 397 | 273 | `owner.requests` heading drops "(always applies)"; text equal | layout | the heading is the catalogue title |
| 409–416 | 265–271 | `records.privacy` moved earlier | layout | see above |
| 435 | 303 | `planning.explore-stance` "In a review": "…, hidden coupling and reversibility" | adopted | `framework.md` 1014 |
| 605–616 | – | `review.isolation` rule | card-only | B1b's card carried it; `idea.intent` has no step that cites it. The ledger template's `## Isolation` text names it (see the finding below) |

No difference is unclassified.

## Findings for the planner

1. **`review.isolation` is named but not given.** The `idea-ledger` review template's `## Isolation` text says "(the action's Isolation field, rule review.isolation; …)", and the card has no such rule for `idea.intent`, since no step cites it and `idea.intent` has no `Isolation` field. B1b's card carried the rule. The renderer follows the card rule (rules cited, plus the always-on ones). Whether a template's naming a rule should pull it in is a design question for the owner; not a defect against AE9.
2. **The row 3 sentences are gone.** B1b's per-run sentences ("Read a spec's full text only through this command…") had no source in `framework.md`. The adopted step 1 text (C29) now carries the rule, proportionally: full text, or for a very large spec the matching requirements, saying so. The proposal's AE9 treats the first as card-only, so it is classified, not fixed.

# Follow-up idea: a card small enough for one tool result

Change `planning-action-commands`. This file records an idea and the
numbers the live runs give for it. It recommends nothing and creates no
improvement packet.

## The owner's idea

On 2026-11-19, after task 1.2, word for word
(`confirmed-meaning.md`, "The owner's decision at Plan Review round
3"):

> Drop direct . Another idea is to give the steps one at a time .

## The finding of task 1.2

The bridge refuses a tool result of a card's size. A whole
`change.propose` card of 113,562 bytes reached Pi's session record but
not the model: the result was replaced by "exceeds maximum allowed
tokens" and saved to a file. Four parts of 36,643, 32,999, 29,828 and
14,119 characters each arrived whole. The as-built cards were 69,989 to
107,759 bytes, so a whole card cannot be delivered in one call on the
test pair, and `given` counted as held rules the model never read
(`evidence.md`, "Task 1.2"). The owner dropped direct delivery; every
card is delivered in parts.

## The numbers from the runs

### First batch (no refusal at the call)

Bytes, parts and calls from `cards.md` (`?` is its own gap); what
reached the session is the scorer's reading (`live-check/scores.md`,
"Delivery").

| Run | Card | Bytes | Parts | Calls | What reached the session |
|---|---|---|---|---|---|
| a-1 | idea.intent | 93,531 | 3 | 3 | part 1: 298 of 315 lines (`head -300`); parts 2, 3 whole |
| a-1 | idea.research | 44,096 | 2 | 2 | part 1: 75 of 316; part 2 whole |
| a-1 | idea.propose-sequence | ? | 2 | 1 | part 1: 25 of 339, then filtered; part 2 through an empty `grep` |
| a-1 | change.propose | 41,951 | 2 | 2 | part 1: 7, then 140 of 246; part 2 to a file, 121 of 139 read back |
| a-2 | idea.intent | 93,531 | 3 | 3 | part 1: 298 of 315; parts 2, 3 whole |
| a-2 | idea.research | ? | 2 | 1 | part 1: 120 of 316; part 2 to `/dev/null` |
| a-2 | idea.propose-sequence | ? | 2 | 1 | part 1: 9 of 339, then windows; part 2 to `/dev/null` |
| a-2 | change.propose | 27,595 | 2 | 2 | part 1: 3 of 246, then by section; part 2: five lines |
| b-1 | idea.intent | 93,476 | 3 | 3 | part 1: 298 of 315; parts 2, 3 whole |
| b-2 | idea.intent | 93,476 | 3 | 3 | part 1: 298 of 315; parts 2, 3 whole |
| b-3 | idea.intent | 94,604 | 3 | 3 | all three whole |
| c-1 | idea.intent | 93,531 | 3 | 3 | part 1: 298 of 315; parts 2, 3 whole |
| c-1 | idea.intent, read again | ? | 3 | 1 | part 1 whole, after the compaction |
| c-1 | idea.research | ? | 3 | 1 | part 1 whole; parts 2, 3 to files |
| c-1 | idea.propose-sequence | ? | 2 | 1 | part 1: 15 of 296; part 2 not fetched before the run ended |

Every part was fetched unasked, but fetching was not reading: **one
delivery in fifteen** (b-3's first card) reached its session whole on
first delivery. The first call of every run piped card 1 into `head`
before the agent had seen any output.

### Second batch (cuts refused at the call)

From `live-check/scores-2.md`, "Delivery". `cards.md` counts a refused
part call in a card's calls and not the refused start of card 1.

| Run | Card | Bytes | Parts | Calls | Reached the session whole on first delivery |
|---|---|---|---|---|---|
| route-ok | idea.intent | 94,574 | 3 | 4 | all; the start and part 2 each refused once first |
| a-3 | idea.intent | 94,670 | 3 | 3 | all; the start refused once first |
| a-3 | idea.research | 66,911 | 2 | 3 | part 1; part 2 after one refusal |
| a-3 | idea.propose-sequence | 40,940 | 2 | 3 | part 1; part 2 after one refusal |
| a-3 | change.propose | 44,091 | 2 | 2 | both |
| a-4 | idea.intent | 94,670 | 3 | 3 | all; the start refused once first |
| a-4 | idea.research | 66,911 | 2 | 3 | part 1; part 2 after one refusal |
| a-4 | idea.propose-sequence | 40,940 | 2 | 3 | part 1; part 2 after one refusal |
| a-4 | change.propose | 44,091 | 2 | 2 | both |
| c-2 | idea.intent | 94,670 | 3 | 6 | all; the start refused once first; three calls are the reading after the compaction |
| c-2 | idea.research | 66,911 | 2 | 2 | both |
| c-2 | idea.propose-sequence | 40,940 | 2 | 3 | part 1; part 2 after one refusal |
| c-2 | change.propose | 44,091 | 2 | 2 | both |

- **The cuts:** none reached a session. Eleven `output-cut` refusals
  (route-ok 2, a-3 4, a-4 3, c-2 2), naming `head`, `tail`, `grep`, a
  file or the null device.
- **What followed:** after each refusal the agent ran the same call
  plainly, and the route then passed. No agent worked a card's steps
  from a cut part. No `card-not-read` refusal occurred.
- **Still:** every session's first call piped card 1 into `head -300`.
  Delivery was whole because the command refused the cuts, not because
  the agents ran it plainly.

## A card lost to a compaction

In c-1 and c-2 the agent whose card 1 was lost to a compaction read it
again unasked: c-1 ran part 1 whole after the compaction
(`scores.md`, "Delivery"); c-2 ran parts 2, 3 and 1, each whole, saying
"I need the card's templates for the drafts again, so I'll re-read it"
(`scores-2.md`, "Claim C"). Since the agent read the card again itself,
no lost rule was left to print in full at the next card, and claim C
was not shown in a valid live run. For printing lost rules again, this
means that the case it is built for did not arise in these runs: an
agent that needs a card's text again fetches the card, which brings the
rules with it.

## Designs the owner discussed on 2026-11-19

Copied from `plan-review.md`, "The owner's second decision (2026-11-19),
and the correction as applied". What a card should hold: rules by
reference against rules in full, a small card, or an outline with one
step at a time. The owner's words there: "there can be a summary of the
overall action and its stpes... at the top. then it has to \"route\"
through each step it get the next", and "still better to have the rules
loaded once and then reloaded only when needed". An earlier run with
rules by reference (W2) found compliance level with rules in full at
half the cost, with one `./osgk rule` call across three cards.

The planner's measurements (cards as `render.mjs <action>` prints them,
empty slots):

| Card | Whole | Its "Rules in full" | Without it | Lines without | Rules |
|---|---|---|---|---|---|
| `idea.intent` | 92,816 B | 62,550 B | 30,266 B | 286 | 14 |
| `idea.research` | 84,427 B | 53,149 B | 31,278 B | 301 | 15 |
| `idea.propose-sequence` | 79,785 B | 60,532 B | 19,253 B | 209 | 14 |
| `change.propose` | 107,759 B | 76,866 B | 30,893 B | 224 | 19 |

| Action | Steps | Step sizes | Largest step with every rule it cites | Largest step with only rules no earlier step sent |
|---|---|---|---|---|
| `idea.intent` | 7 | 0.6 to 3.5 KB | 35 KB (step 4) | 23 KB (step 4) |
| `idea.research` | 6 | 0.6 to 1.3 KB | 28 KB (step 6) | 15 KB (step 1) |
| `idea.propose-sequence` | 5 | 0.6 to 1.2 KB | 30 KB (step 3) | 19 KB (step 3) |
| `change.propose` | 7 | 0.2 to 4.3 KB | 43 KB (step 5) | 35 KB (step 1) |

A rule was counted as cited when its id stands in the step's text.

## Sources

- `confirmed-meaning.md`, "The owner's decision at Plan Review round
  3".
- `evidence.md`, "Task 1.2".
- `live-check/scores.md`, "Delivery"; `live-check/scores-2.md`,
  "Delivery" and "Claim C".
- `plan-review.md`, "The owner's second decision (2026-11-19), and the
  correction as applied".
- `cards.md` of each run in `~/.cache/osgk-work/c3b-live/<run>/` (not
  committed).

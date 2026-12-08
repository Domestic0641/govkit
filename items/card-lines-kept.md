# No line of a card is lost before the agent

## Why
Four lines written in two cards never reach an agent, and nothing reports it. The worker is not told to stop before an action that needs the owner's yes, how to run a task's proof, or to run no test in a review; the executor is not told that a returned action not approved goes back to the planner.

## Contributes to
- records: the command gives an action its card whole, so what the kit's text says is what the agent is told.
- Objective: Outcome ("the agent builds what the owner wants, only that"): a rule written in a card governs the agent only if the agent is shown it.

## What changes
- Every line written in a card's step is shown to the agent on the printed card and in a worker's packet.
- The check of the cards refuses a card with a step line it would not show, and names the card, the step and the line.
- The four lines lost today (one on the execute card, three on the worker card) reach the agent, with their wording kept.
- The check goes by the form of a line, never by its words.

## Why this is the least
Repairing the four lines alone would leave the next such line to be lost unseen; the check alone would refuse the kit as it stands. Both together are the least that stops the fault and keeps it stopped.

## You will see
- The printed execute card holds the line on a returned action not approved, and the printed worker card and a worker's packet hold the three lines on actions, proofs and reviews.
- A card given a step line that is not a known field is refused by the check of the cards, with the step named.

## Not included
- The planning card's "Also at this stop:" line: it was repaired on 2026-12-07 and prints whole; this item does not touch the planning card.
- Lines of the Records and Routes sections of a card: none is lost today, and the request is about step lines.
- Cards already installed in other projects: they get the repair with their next update.

## Depends on
none

## Capability: records

### Added requirements

#### Requirement: A card reaches the agent whole
Every line written in a step of a card is shown to the agent the card is printed for, or the card is refused.

##### Scenario: A step line the reader does not know
- WHEN a step of a card holds a line that is not one of the step's known fields, nor the continuation of one, nor part of the step's opening text
- THEN the check of the cards refuses the card and names the card, the step and the line

##### Scenario: The kit's own cards
- WHEN the kit's cards are checked
- THEN no line of any step is missing from the card as printed for an agent or put in a worker's packet

## Follow-ups taken up
- a-line-of-a-card-s-step-that-starts-with-20261208

## Record
- entry: 1
- kind: item
- record: items
- action: planning
- route: plan written
- date: 2026-12-08
- session: 01a256a3-306d-75a2-8824-1aecb8c8d934
- authority: approve and begin.
- base: d01ba68fb92fdcb3246d993bf5e32858ca8d0336
- summary: No line of a card can be lost between its source and the agent
- status: wanted
- note:

# Recommendation on the cutover cost rule

The roadmap's cutover rule asks that v2 be "no worse than v1 on cost". This
page compares what W1 measured for v1 with what it projects for v2, and
recommends whether that rule should stay. It changes no roadmap file. The
owner routes it to Roadmap Develop or leaves it. Every figure is in
`evidence.md` (sections 2.3, 8.1 and 8.2).

## The two sides, in instruction bytes

Same span on both sides: from the owner's request for a small change to its
archive (`idea.intent` to `change.complete` in v2).

| | v1, measured | v2, projected |
|---|---|---|
| Run | `fix-rehearsal-without-spec-deltas`, 5 sessions | the reference small change, 8 cards in 3 sessions |
| Static | 84,062 | static rule text, 47,749 per session |
| Workflow text | 218,620 | the cards |
| Routing | 60,756 | not projected |
| Launch | 11,473 | not projected |
| **Total** | **374,911** | **650,157** (designed); 956,237 if every card is in full |

**What each side leaves out.**

- **v1:** command output that is not a read of a workflow file (for
  example `openspec instructions apply`) is in no class, so v1's figure is
  a little low. The rest of the system prompt (tool and skill lists) is
  left out on both sides. A file read by a script without naming its path
  is not counted.
- **v2:** the projection counts only the cards and the static rule text.
  It leaves out the rest of the `AGENTS.md` files, routing, launch packets,
  and the text that commands print at use. All of these would add to it.
  It assumes every command is built; until then the cards are heavier
  (1,087,100 bytes for the same run).
- **Recorded or derived:** v1's figures are recorded from the session
  records, not derived. v2's figures are projected from today's renderer;
  none is recorded.
- **Span difference:** v1's run had one isolated reviewer session (8,183
  bytes, 4 requests, 2.2% of the run's instruction bytes) that v2's
  reference change does not have.
- **Tokens:** v1 has token figures (96 requests; 5,780,485 cache-read
  tokens; largest request 106,060). v2 has none until a live run.

**What the comparison shows.** On instruction bytes, the projected v2 run
is heavier than the measured v1 run, even counting only part of v2. The
design meets its own target against today's v2 render (47.9% below
1,247,017), but not against v1.

## How two runs' token counts are compared without a price

The records' cost fields are zero, so no money figure is used. Compare:

- class by class: requests, input, output, cache-read and cache-write
  tokens, each summed separately;
- the largest single request;
- the number of compactions;
- with each session's model and reasoning level stated. A difference in
  model or level is reported, not converted.

A run is "no worse" on a class when its figure is at or below the other's.
No class is weighted against another.

## The two candidate rules

1. **"No worse than v1 on cost"**, as the roadmap's cutover item has it.
2. **"Correctness and authority handling no worse, and cost no worse or a
   stated premium the owner accepts for a named benefit."**

## Recommendation: rule 2

**Reasons.**

- On the projection, v2 would fail rule 1 on instruction bytes for a small
  change (650,157 against 374,911). Rule 1 would then block cutover, or
  push later items to cut words that carry the framework's guarantees.
- v2's extra weight buys named benefits: each rule a step depends on is in
  front of the agent when it acts, instead of in a file it may not read.
  Rule 2 lets the owner weigh that premium in figures, instead of having a
  fixed rule decide it.
- Rule 2 keeps the hard line where it matters: correctness and authority
  handling may not get worse at any price.
- Cost is not instruction bytes alone. Most of v1's tokens are cache reads
  (5,780,485), which depend on how many requests a run makes and how large
  each is. v2's token cost is unknown until a live run. Rule 2 asks for the
  premium to be stated once it is measured.

**What would change it.** A live v2 run (W2 or C3) measured by the same
method that is no worse than v1 in every token class. Rule 1 would then be
met and is the simpler rule to keep. A live run that is much worse would
call for weight work before cutover under either rule.

# Card weight

This document gives the weight of the action cards: how it is measured, what
v1 weighs, what the cards are projected to weigh once their commands are
built, and the limit on each. The figures come from change
`weight-design-catalogue` (item W1 of roadmap `action-framework`). Its
`evidence.md` shows how each one was found. Once the change is archived,
its folder is under `openspec/changes/archive/`.

## The measure

A run's weight has two parts, measured the same way for v1 and v2. Each part
is reported for each session and summed for the run.

- **Instruction load, in bytes.** The instruction text that entered a
  session, counted each time it entered. It has four classes:
  - **Static:** the `AGENTS.md` files the harness loads at session start.
    In v2 these include the static rule text.
  - **Workflow text:** in v1, each read of a skill, standard, kit document
    or template. In v2, each rendered card, each rule printed again, and
    each rule or how-to text a command delivers.
  - **Routing:** in v1, the per-message Governance instructions and each
    `governance.confirm-frame` output. In v2, the label command's output.
  - **Launch:** the packet a launched session starts with.
- **Run tokens.** From the session record: the number of requests; input,
  output, cache-read and cache-write tokens; the largest single request;
  and the number of compactions. No cost figure is derived, because the
  records' cost fields are zero.

## The v1 baseline

**A small change.** `fix-rehearsal-without-spec-deltas`, from the owner's
request to the end of Change Complete, in five sessions:

| Class | Bytes |
|---|---|
| Static | 84,062 |
| Workflow text | 218,620 |
| Routing | 60,756 |
| Launch | 11,473 |
| **Total** | **374,911** |

The run made 96 requests, with 5,780,485 cache-read tokens. Its largest
single request was 106,060 tokens, and there were no compactions.

**An improvement capture.** One capture in one session loaded 57,790 bytes
of instructions.

**Limits of the measure.** Command output that is not a read of a workflow
file is in no class. In v2 an action command's output is Workflow text, so
v1's figure is a little low. The rest of the system prompt (the tool list
and the skill list) is outside the Static class on both sides.

## Where each rule is delivered

Schema §8b, "Rule delivery", is the full statement. In brief:

- **The static instruction file** holds the 11 rules with `Applies:
  always` and the 6 preamble topics, in full. The harness loads it once for
  a session.
- **A card** carries each `pasted` rule its steps cite. The rule is shown in
  full the first time the session is given it, and in one line after that.
- **A command** delivers a `linked` rule at the moment it applies. The
  command's Definition in `framework.md` names each rule it delivers, under
  "**Delivers.**". After W1 no rule is `linked`: every candidate failed
  schema §8b's test.

## The reference small change

No research, no sequence, no isolated reviewer, one execution unit and no
correction: eight cards in three sessions.

| Session | Cards, in order |
|---|---|
| Planner | `idea.intent`, `change.propose`, `change.write`, `review.planning`, `review.delivery`, `change.complete` |
| Executor | `change.execute` |
| Worker | `execute.worker` |

- **Designed total:** the static rule text once for each session, and each
  `pasted` rule in full once in each session.
- **Full total:** the static rule text once for each session, and every
  card in full. It is the case where the session record of what was given
  is lost.

## The projection

The projection models schema §8b and the first-paragraph rule of schema
§8 on the cards as `bin/lib/render.mjs` renders them now. In bytes:

- **Today:** the card as the renderer shows it now.
- **Full:** without the static items, with each helper cut to its first
  paragraph.
- **Repeat:** the full card with one line for each `pasted` rule.
- **Interim:** the full card with each helper's whole Definition. A card
  has this size while its commands are not built, because it then shows the
  whole Definition (schema §8, "A command not built yet"). It has no
  limit.

| Card | Today | Full | Repeat | Interim |
|---|---|---|---|---|
| `idea.intent` | 148,407 | 93,138 | 35,698 | 100,659 |
| `idea.research` | 132,080 | 70,238 | 22,428 | 84,332 |
| `research.execute` | 85,229 | 37,481 | 10,815 | 37,481 |
| `idea.propose-sequence` | 131,582 | 80,112 | 24,561 | 83,834 |
| `change.propose` | 164,790 | 108,086 | 37,935 | 117,042 |
| `change.write` | 151,367 | 102,698 | 33,521 | 103,619 |
| `change.execute` | 178,645 | 111,231 | 40,053 | 130,897 |
| `execute.worker` | 105,288 | 43,446 | 12,737 | 57,540 |
| `change.complete` | 192,498 | 111,250 | 53,684 | 144,750 |
| `review.planning` | 211,018 | 143,758 | 35,115 | 163,270 |
| `review.delivery` | 173,322 | 106,107 | 30,917 | 125,574 |
| `review.worker` | 73,824 | 24,065 | 9,945 | 26,076 |
| `review.dispose` | 165,044 | 114,047 | 32,794 | 117,296 |

The static rule text is 47,749 bytes.

For the reference small change:

| Total | Bytes |
|---|---|
| As rendered today | 1,325,335 |
| Designed | 660,016 |
| Full | 962,961 |
| Interim full | 1,086,598 |

**Against today's render.** Before W1 the renderer gave the reference small
change 1,247,017 bytes. The designed total is 47.1% below that. The design
had to reach at least a quarter below it (935,262 bytes).

**Against v1.** The two figures do not cover the same text. v1's run loaded
374,911 bytes of instructions, counting all four classes. v2's designed
total of 660,016 bytes counts only the cards and the static rule text, and
is larger.

## The budget

Each limit is the projected figure plus 10%, rounded up to the next whole
kilobyte (1,000 bytes). It is a growth limit, not a claim of parity with
v1. Each card has its own limit, so a small card cannot grow to the size of
the largest without anyone seeing it.

| Limit | Today | Projected | Limit |
|---|---|---|---|
| `idea.intent` | 148,407 | 93,138 | 103,000 |
| `idea.research` | 132,080 | 70,238 | 78,000 |
| `research.execute` | 85,229 | 37,481 | 42,000 |
| `idea.propose-sequence` | 131,582 | 80,112 | 89,000 |
| `change.propose` | 164,790 | 108,086 | 119,000 |
| `change.write` | 151,367 | 102,698 | 113,000 |
| `change.execute` | 178,645 | 111,231 | 123,000 |
| `execute.worker` | 105,288 | 43,446 | 48,000 |
| `change.complete` | 192,498 | 111,250 | 123,000 |
| `review.planning` | 211,018 | 143,758 | 159,000 |
| `review.delivery` | 173,322 | 106,107 | 117,000 |
| `review.worker` | 73,824 | 24,065 | 27,000 |
| `review.dispose` | 165,044 | 114,047 | 126,000 |
| Static rule text | — | 47,749 | 53,000 |
| Reference small change, designed | 1,325,335 | 660,016 | 727,000 |
| Reference small change, in full | 1,325,335 | 962,961 | 1,060,000 |

"Projected" is a card's full size, the static rule text's size, or the
total. "Today" is the renderer's figure now, for comparison only.

## How the budget changes

Only through a governed change that the owner approves.

## Where the figures come from

- **The limits** come from W1's projection on the renderer of C1
  (`bin/lib/render.mjs`). W2's check compares its own render with them.
- **The projection script** is change `weight-design-catalogue`,
  `evidence/project-cards.mjs`. Run on this folder, it prints every figure
  in "The projection".
- **The v1 baseline** was measured from the Pi session records of the two
  runs. The method is in the change's `evidence.md`, sections 2.1 to 2.3.

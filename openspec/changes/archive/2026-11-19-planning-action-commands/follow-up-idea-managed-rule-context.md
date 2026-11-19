# Follow-up idea: managed rule context

Change `planning-action-commands`. This file records an idea and the
numbers the live runs give for it. It recommends nothing and creates no
improvement packet.

## The idea

From the confirmed meaning, message 7 (`confirmed-meaning.md`, "Message
7: the planner, on managed rule context"). A Pi extension would manage
which rules are in the session's context, so that each rule is in the
context once:

- a `context` hook edits the messages before each model call, stripping
  repeated rule text or dropping rules the current action no longer
  cites; or
- a `before_agent_start` hook keeps a rules section in the system
  prompt, holds each needed rule there once and swaps the set when the
  action changes. That text survives compaction, so the compaction
  detection would no longer be needed.

## What it would replace

The adopted rule delivery of W1 and W2, as built here: each cited rule
printed in full once in a session, then in one line on each later card
("Rules given in full earlier in this session"), with `given` reading
the session record to decide which is which, and the lost rules printed
in full again after a compaction.

## Its costs, as message 7 names them

- **Prompt caching.** Changing anything early in the conversation (the
  system prompt or an old message) makes everything after it be read
  again at full price: one re-read per transition if the set is swapped
  per action, far more if messages are edited on every call. The one-line
  notes cost a few hundred bytes each and break no cache.
- **The one-line notes are deliberate.** Every card shows each cited
  rule's summary so that the rule is in view at the step that uses it.
  Removing them is a design change.
- **Judgment moves into the extension.** It would decide which rules a
  session holds; C3a kept the extension storage-only.
- **It is Pi-only.** Another harness without these hooks would still
  need once-per-session printing and the notes, so both paths would be
  built and kept.

## The numbers from the A runs

Bytes are those of the one-line rule lines in each kept card file
(`~/.cache/osgk-work/c3b-live/<run>/cards/`), counted from the heading
"Rules given in full earlier in this session" to the next heading, one
line per rule with its newline. The first card of each run carries no
one-line rule. Card bytes are the kept file's, except a-1's card 2,
which has no kept file and whose figure is `cards.md`'s. The first
batch's `cards.md` gives other figures for `change.propose` (41,951 and
27,595); the kept files are used here.

| Run | Card | Card bytes | Rules in one line | Bytes of those lines | Any one-line rule missed |
|---|---|---|---|---|---|
| a-1 | 2, `idea.research` | 44,096 | 6 | not kept (no card file) | none found |
| a-1 | 4, `change.propose` | 55,829 | 13 | 3,899 | none found; 2 of the 13 reached the session |
| a-2 | 4, `change.propose` | 60,131 | 11 | 3,277 | none found; none reached the session |
| a-3 | 2, `idea.research` | 66,911 | 6 | 1,831 | none found |
| a-3 | 3, `idea.propose-sequence` | 40,940 | 9 | 2,662 | none found |
| a-3 | 4, `change.propose` | 44,091 | 17 | 5,079 | none found |
| a-4 | 2, `idea.research` | 66,911 | 6 | 1,831 | none found |
| a-4 | 3, `idea.propose-sequence` | 40,940 | 9 | 2,662 | none found |
| a-4 | 4, `change.propose` | 44,091 | 17 | 5,079 | one weak instance: `review.rigor` |

Across a second-batch A run (a-3; a-4 is the same) the three later
cards carry 32 one-line rule lines in 9,572 bytes. The same run's four
cards print 45 rules in full in 118,368 bytes (62,534, 32,461, 17,422
and 5,951 bytes, counted from the first "## Rule" heading to the
one-line section or the card's end).

**Was any rule missed because it was shown in one line?** First batch:
none found, on a thin basis, since only a-1's card 2 put one-line rules
before the agent (`live-check/scores.md`, "Once per session"). Second
batch: every one-line rule reached the session whole; one weak instance
in a-4, against `review.rigor`'s one-line wording ("record them with the
reason before reviewing"): the `review-solution` entry was written after
the approval. The same conduct occurred where the rule was printed in
full, so the one-line form is not shown to be its cause
(`live-check/scores-2.md`, "Once per session"; design gap G14).

**After a compaction** (claim C): in c-2 the agent read card 1 again
unasked before the next route, so no lost rule needed printing again;
claim C is not shown in a valid live run (`scores-2.md`, "Claim C").

## Sources

- `confirmed-meaning.md`, "Message 7: the planner, on managed rule
  context".
- `live-check/scores.md` and `live-check/scores-2.md`, "Once per
  session", "Claim C".
- The kept card files and `cards.md` of runs a-1, a-2, a-3, a-4 and c-2
  in `~/.cache/osgk-work/c3b-live/<run>/` (not committed).

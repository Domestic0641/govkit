# The independent reading

Before adoption, a reviewer other than the author reads every removal and every shortened boundary sentence against its original (roadmap item M3, "An independent reading"). This file is the protocol. [`../design.md`](../design.md), D12, gives the reasons.

**K** is `openspec-kit2/`. **R** is the run folder `~/.cache/osgk-work/m3-live/`, outside the repository.

## Who reads

- A session on `claude-bridge/claude-opus-5-5` at high (role `independent-reader` of [`../model-roles.yaml`](../model-roles.yaml)). The author of the text is the executor, on another model, with its workers.
- Each reader starts fresh, through `node .openspec-kit/bin/session-handoff.mjs start --work --role independent-reader --task-file <packet's task file>`, with the owner's approval of the envelope as its `--approval`.
- A reader is read-only. It reads the packet and any file of the repository. It changes nothing, starts no session and runs no command that writes.
- At most five reader sessions (the effect envelope). Four are planned and one is kept in reserve ("The fifth session").

## What is read

| Part | What | Original | Text now |
|---|---|---|---|
| M1 | Every row `boundary · shorten` and `boundary · cut` of item M1's table (`K/trace/m1/table/`): 300 rows in 58 of the 63 rules and topics | The Statement before M1, in `K/reference/rules-before-m1.md` | The Statement at the base, in `K/reference/framework-before-m3.md` |
| M3, changed rows | Every row `removed · …`, `… · shortened`, `code` and `template` of this change's tables, and every row of "New text" and "Structural changes" | The sentence at the base, as `trace.mjs split` prints it | What the row names: the step, the rule and paragraph, the template heading, or the command |
| M3, moved rows | Every `kept` row whose target is a `fetched` rule, or a card when the sentence came from a rule, a topic or a fact | The sentence at the base, with the cards or the always-on text it was in | The fetched rule and the line that names it, with every place that line stands; or the step it moved to |
| M3, delivery kinds | Every rule whose `Applies` changed, and every rule that was split | The rule at the base, with the actions that cited it | Each rule now, its `Applies`, the steps that cite it and the lines that name it |
| M3, actions whole | Each of the thirteen actions | Its Purpose and steps at the base | Its Purpose and steps now, with its "New text" table |

Part M1 exists because nobody independent has read the text that M1's author corrected after its review (roadmap, M1's Result). It reads M1's text as it stands at the base, so it does not wait for this change's text.

### The four sessions

| Session | Reads | When |
|---|---|---|
| 1 | Part M1: the preamble topics, the always-on rules and the routing and session rules (M1's tables 01 to 04) | Any time after task group 1 |
| 2 | Part M1: the other rules (M1's tables 05 to 08) | Any time after task group 1 |
| 3 | Part M3: groups G1, G2 and G3 | After task group 12 |
| 4 | Part M3: groups G4 to G8 | After task group 12 |

`node K/bin/trace.mjs reading --part m1 --tables 01-04` and its like write one packet for each session into R. A packet holds, for each row or item in turn: its id (element and sentences); the original text; the placement and the reason; and the text now that the row names, quoted whole with its place. A reader does not have to open the tables to do its work.

### The size of a packet

- Task 13.1 records the rows and bytes of each packet before any reader of part M3 starts. The planner's estimate for part M3 is about 500 KB in all. It is an estimate: the text does not exist yet.
- A packet of more than 400 KB is split by group, and its second half goes to the other planned session of its part if that keeps both under 400 KB, or else to the fifth session.
- If the five sessions cannot cover the packets, no reader of part M3 starts. The executor returns to the planner, who takes it to the owner: more sessions are outside the envelope.

### The fifth session

It is used once, for the first of these that arises:

1. the second half of a packet that was too large;
2. the rows that a reader did not finish;
3. a second reading after corrections that changed more than thirty rows. It reads those rows alone.

When a second need arises after the session is used, the executor records it and returns to the planner. The rows concerned are listed as not read, and the planner decides at Change Review whether to ask the owner for another session.

## What the reader is asked

For each row, one question, by the row's kind:

| Row | Question |
|---|---|
| `removed · repeats` | Does the text that the row names say everything of the original that an agent must act on: each condition, exception, limit, actor, order and "never"? Does that text reach every session that received the original? Where it is a fetched rule: does the line that names it stand where the sentence stood, and is the sentence only detail of that rare situation? |
| `removed · held`, `code`, `template` | Does what the row names really hold the purpose: is the command built, and does its code or its message do what the sentence asked; does the template heading ask what the sentence asked? |
| `removed · unprompted` | Is there a failure that the sentence prevented and that a capable model would still make? |
| `· shortened`, and part M1's `shorten` | Does the shorter text keep each condition, exception, limit, actor, order and "never" of the original? |
| part M1's `cut` | Does the rule or topic that the reason names state the same boundary, and does it reach every card that the cut sentence reached? |
| "New text" | Does the sentence add a duty, a limit or a permission that its source does not support? |
| A moved row, to a `fetched` rule | Does the move pass the five tests of the placement model: is the situation an event the agent can see and off the ordinary path of every action that carried the sentence; does the line say when to fetch and what to hold back; is nothing needed to recognise the situation in the fetched text? Does the line reach every session that received the sentence, including a session with no card when the sentence was always-on? |
| A moved row, to one card | Does only that action's session act on the sentence? Would another session that received it at the base need it? |
| A delivery kind | For a rule that is now `fetched`: is it off the ordinary path of every action that cited it at the base? For a split: does each part reach the actions that need it? |
| An action whole | Does the text now hold a duty, a limit or a permission that no base sentence, no rule the card pastes and no row of "New text" supports? Does it leave out a stop, a record, an exit or a limit on what the action may write that the base had? |
| "Structural changes" | Does the change remove or weaken an owner stop, a required record, an exit, or what an action may write, without an owner decision named as its source? |

The reader does not judge style, order or length, and does not propose new wording. It names what is lost.

## What the reader returns

One list, in the reply that ends its session. For each finding:

- the row's id;
- **lost**, **weakened** or **unsupported**, and the words of the original that show it;
- where the reader looked for those words and did not find them.

Then two lines: how many rows it read, and any row it could not judge, with the reason. A reader that could not finish says where it stopped.

## What the executor does with a finding

1. **Check it.** Read the original and the named text.
2. **If the words are lost or weakened: restore.** Put the original words back where the row places the sentence, or change the row to `kept`. For part M1 the words come from `K/reference/rules-before-m1.md`, and the row becomes `rule · restored`. The executor writes no new wording to settle a finding.
3. **If the executor does not agree,** it leaves the text and records the finding with its reason. The planner decides each such finding at Change Review.
4. **If restoring is not enough,** for example because the original itself conflicts with the pattern for work handed on, the finding returns to the planner.
5. **Run the gate again** for the last group: the table check, the six checkers and the sizes.
6. **Record it** in `evidence.md`, section "The independent reading": each finding in the reader's words, what was done, and the commit.

## What the reading cannot show

A reader finds a clause that was dropped. It does not show how an agent behaves without a sentence that was removed as a repetition. The runs of this change and of the later items test that, and a failure there is traced and restored as the roadmap says ("After M3").

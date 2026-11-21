# The placement model

This is the test that decides where each piece of text a session reads lives: in a command, a template, a rule, a card, or nowhere. Roadmap item M3 adopts it from the trial of item M2 (`openspec/changes/archive/2026-11-20-trial-outcome-cards/trial/placement-model.md`), with what the trial's run held up and what the owner added on 2026-11-20 (`roadmaps/action-framework/owner-direction.md`, "The next phase").

It applies to every sentence of an action's Purpose and steps, of a rule's or preamble topic's Statement, and of a fact's Definition. Every later item that changes such a sentence applies it again and updates the sentence's row ([the trace](../trace/README.md)).

> **Draft note, not part of the delivered document.** This file is the draft of `openspec-kit2/docs/placement-model.md`. Task 3.1 delivers it there. The link above is written for that place.

## The test, in order

Ask the questions in this order and stop at the first yes.

1. **Code.** Does a command do this, or refuse it, and does its message say what to do at that moment?
   - The command must be built, and its code must have been read, not only its Definition.
   - A sentence that only describes what a command does goes here. So does a boundary that the command enforces, when the refusal names the repair.
   - A command that could hold the sentence, but is not built, does not count. The sentence stays as text and its row is marked ("Marked mechanics", below).
2. **Template.** Is this the shape of something written?
   - It becomes a heading, or a question under a heading, in the record's template. The card shows the template, so the step does not list the record's parts again.
3. **Shared rule.** Is this a boundary or a judgment that more than one action needs?
   - It is stated once, in one rule. "Where a rule is delivered", below, says which of three ways the rule reaches a session.
4. **The card.** Does only this action need it?
   - It is stated in the step, with no rule reference. A rule that the card already states clearly is not cited.
5. **Removed.** Nothing above applies.
   - The row records what the instruction was for and what holds that purpose now: a command, a record, an exit, or other text that the same session reads.
   - Its original is kept in the reference copy.

## What is never reduced

- An owner stop, a required record, an exit, and what an action may write.
- The stop for costly research.
- A boundary that would be left held by text alone on no card, or by a command that is not built. Where a removal rests on another text, that text reaches the same session: it is on the same card or in the always-on text. The detail of a rare situation may rest on a fetched rule, when the line that names that rule stands where the sentence stood.

No instruction is removed only because the owner's direction does not mention it. The burden of proof is on the removal.

## Where a rule is delivered

A rule reaches a session in one of three ways. The schema names them in the rule's `Applies` field (schema §8b).

| `Applies` | The rule is delivered | Use it when |
|---|---|---|
| `always` | In the session's instruction file, in full, once | Every session needs it at every moment: it governs what a session may do before any action has started, or at any point of any action |
| `pasted` | With the card of each action that has a step citing it, in full once in a session | The ordinary path of the action needs it |
| `fetched` | By the agent, with `./osgk rule <id>`, when it sees the situation that a line on the card or in the always-on text names | It applies only in a named situation that is rare or special |

The schema has a fourth value, `linked`, for a rule that one command delivers while it runs. No rule uses it, and this model does not place text there: a command that detects a situation is work for after cutover.

### When a rule may be fetched

A rule, or a part of one, is `fetched` only when all five hold. If one fails, the text stays `pasted` or `always`.

1. **The situation is an event the agent can see.** Something happens that the session can point to: an owner message of a certain kind, a command's result, or a choice the agent is about to make. A condition that is quietly true all the time is not a situation.
2. **The situation is off the ordinary path.** A session that works the action from its start to its usual route does not meet it. Where a run exists, the run did not meet it.
3. **The line that stays says when to fetch and what to hold back until then.** It names the situation in the words an agent would recognise it by, and names the act that must not happen before the rule is read.
4. **Nothing needed to recognise the situation is in the fetched text.** What tells the agent that the situation has, or has not, arisen stays on the card or in the always-on text.
5. **It is none of the things that are never reduced.** The stop itself, the record itself and the exit itself stay where they were. Only the detail of a rare path moves.

No run had shown an agent fetching a rule when this model was adopted. Item M3's rare-path session tested one such line, and each later item's run tests the lines on its own cards.

### The line that names a fetched rule

- **Where it sits.** At the place where the situation arises: in the step, or in the paragraph of the pasted or always-on rule that the text was split from. It is never collected into a list elsewhere.
- **Its form.** A bold lead that names the situation, then one sentence: when, the command in backticks, and before what. For example: "**Exact overrides.** When the owner tells you to skip or waive a required check, record or step, print `./osgk rule owner.overrides` before you act on it."
- **What it may add.** One more sentence, when recognising the situation needs it or when one boundary must hold even if the rule is not fetched.
- **One call.** Rules that the same situation needs are named in one command: `./osgk rule <id> <id>`.

### A card pastes a rule whole

A card never carries part of a rule. Where only part of a rule fits a card, the rule is split, and each part has its own id and its own `Applies`:

- **A special part.** Paragraphs for a rare situation become a `fetched` rule. The rule they came from keeps one line that names the situation and the command.
- **A part for other actions.** Paragraphs that only some of the citing actions need become a rule that only those actions' steps cite. The trial called such paragraphs `later` and left them in place; they are now split off.
- **A part for one action.** A sentence or paragraph that only one action needs moves onto that action's card, by question 4 of the test, and gets no rule of its own.
- **The id.** `<domain>.<name>`: the domain of the rule it was split from, or the id of the preamble topic it was split from, then a short name for the situation or the audience. It is unique among all catalogue ids.
- **The fields.** The new rule has its own Summary. Its Kit source begins "Split from `<id>`" and names the paragraphs, so the walk to the original kit goes on through the rule it came from.
- **A whole rule may change kind** without a split, when every paragraph of it meets the test above.

### What became of the trial's two open categories

| In the trial | Now |
|---|---|
| `rule · on demand`: the rule stays `pasted` in the framework and a trial step tells the agent to print it | The rule's `Applies` is `fetched`. The step's line stays |
| `later`: a paragraph of a rule that none of the four built actions uses, left out of the trial card | Split off under its own id, cited by the steps of the actions that use it; or moved onto the card of the one action that uses it |

## The always-on text

The always-on rules and the preamble topics are sorted by the same test, sentence by sentence.

- **Stays always-on:** what a session needs before any action has started (working mode, target, entry, focus, owner messages), and what any step of any action may need without warning (noting a follow-up, privacy, how to ask the owner).
- **Moves to one card:** what only one action's session acts on. It is stated in that action's step.
- **Becomes a fetched rule:** what applies only in a named situation. The always-on text keeps the line that names the situation and the command.
- A session that works in DIRECT, OPERATE or READ-ONLY has no card. For such a session the always-on text is everything, so a line there that names a fetched rule must be enough to recognise the situation without any card.

## Facts

A fact is what an action reads: a value that a command observes, or a property of an entry that an earlier action committed.

- **Two kinds.** A fact is printed on the card every time (`Use: always`), or fetched with a command that the step names (`Use: selective`).
  - **Printed:** every run of the action needs the value, so fetching it would cost a call each time. The start command observes it and prints it in the card's Facts section.
  - **Fetched:** only some runs need it, or the agent must first decide what to ask for (which spec, which session). The step gives the command and says when to run it. The card's Facts section does not show it.
- **The Definition says what the value means,** in one or two sentences, at most 300 bytes. It does not say which steps read the fact, what the agent does with it, or how the command gets it.
- **The step says what is observed and why.** It names the fact by its id where it uses it, and says in the same sentence what the value shows and what the step does with it.
- **A boundary found in a Definition is not a fact.** It is placed by the test like any other sentence: usually into a shared rule that the steps citing the fact cite.
- **The card's Facts section** opens with one sentence that says what the values are and as of when. Then each printed fact has its heading, its Definition and its value. Nothing else is shown.

## Marked mechanics

Prose that a command could hold, where the command is not built or does not yet do it, stays as text. Its row carries a mark in the reason cell:

`Mark: <command id> (<item>): <what the command would do>`

- `<command id>` is a command of the Commands catalogue, built or not, or `new` with a working name for a command that does not exist.
- `<item>` is the roadmap item that would build it: `Sb`, `C4`, `C5`, `C6`, or `after cutover`.
- The item named moves the text into its command and removes it from the card only when the command holds it. It updates the row then.

Nothing is built for a mark by the item that writes it.

## A step that repeats a worker's method

Work that one action hands to another follows one pattern (schema §3, `delegate`, and §6a). Where a calling action has a step in which it does the work itself by repeating the worker's method, that step stays until the route to the worker in the same context is built. Its row is marked with the item that builds the route.

## Rules cited by one action or by none

- **Cited by one action.** The rule is folded into that action's card, by question 4 of the test, unless it is kept separate for a reason the row records: it is long and `fetched`, it is the owner's own wording, or a later item's action will cite it too.
- **Cited by no step.** The rule is `always`; or it is `fetched` and a line of the always-on text or of a pasted rule names it; or it reaches no session, and its section says why.

## Three reasons for a removal

| Reason | Meaning | What the row must show |
|---|---|---|
| `repeats` | Other text that the same session reads says it | The rule and paragraph, or the step, that says it |
| `held` | A command, a record, a template or an exit holds the purpose | What holds it |
| `unprompted` | The only reason is that a capable model does this without being told | The row says so. A run is most likely to prove these removals wrong, so the check lists them |

## The patterns the model applies

- **One pattern for the three approvals.** The objective, the sequence and the protected meaning share one pattern: develop it, stop for the owner's approval, then write exactly what was approved. It is stated once, in `planning.protected-meaning`. Each approval step says only what is particular to it.
- **One list for each artifact.** What a sound objective, sequence, solution, plan or delivery looks like is one lettered list in the step that develops or reviews the artifact. Its author works to the list, and its reviewer checks against the same list.
- **A Self-check section in place of self-review steps.** A step in which an action reviews its own work becomes a short section of the record it writes: what was checked, what is uncertain, and how the result differs from what the owner approved. The route refuses the record while the section is empty. A step that checks work returned by another action stays a step, and so does every step of a gate review.
- **Rare paths are named, and their rule is fetched.** The card names the path in one line with the command.
- **"Read first" keeps only judgment.** A step that tells the agent what to read keeps the judgment that the start command's output cannot hold.
- **A step is a short opening line and a list.** Each item starts with a bold lead that names its subject. A second level is used for the items of a criteria list. A paragraph is used only where a list would break one sentence.
- **One sentence in place of the always-on list.** A card does not repeat the always-on rules. It says where they are.
- **Must-haves and nice-to-haves.** The objective's done items are each marked as one or the other, in the intent template.

## Outcome cards

A card states the outcome, the boundary and the judgment that only text can hold. It does not prescribe how the agent thinks or works inside the boundary. Text that prescribes a method stays only where a run has shown a failure that it would have prevented (roadmap principle "The action sets the boundary; the agent works freely inside it").

# Example B: an always-on rule split

This example fixes how a text that every session carries is split into what is always needed and one line for each special situation. It is applied as it stands in group G2. The executor sorts the other static items the same way, by [`../placement-model.md`](../placement-model.md), "The always-on text".

**F** is `openspec-kit2/framework.md`. Sentence numbers are those of `trace.mjs split follow-ups` at the base.

## The case: the preamble topic `follow-ups`

`follow-ups` is the largest item of the static text: 8,100 of its 38,133 bytes, in 21 paragraphs and 65 sentences. Every session holds it from its start, in every mode.

### How its paragraphs sort

| Paragraphs | Sentences | Result | Why |
|---|---|---|---|
| "What a follow-up is" to "A new idea" | 1.1–7.3 | Stay | Noting a follow-up can be needed at any step of any action, without warning |
| "Start now" | 8.1–8.3 | Stays; the instruction to start the session becomes the line that names `sessions.from-a-follow-up` | The owner's "now" is an event the agent sees |
| "No owner present", "Workers", "At the destination" | 9.1–11.1 | Stay | Short, and each tells a kind of session what it may not do |
| "During execution" | 12.1–12.3 | Removed here | Only the session that runs `change.execute` acts on it, and that card's step says it |
| "Outside GOVERNED", "In OPERATE" | 13.1–14.2 | One sentence and a line stay; the rest becomes the fetched rule `follow-ups.outside-governed` | Noticing an item in a session that runs no action is an event |
| "Another repository" | 15.1–15.5 | The boundary and the question stay; the rest goes to `sessions.another-repository`, now fetched | The owner's yes to raising it elsewhere is an event |
| "Excluded work" | 16.1–16.2 | Stays | A boundary on scope at every step |
| "Common purpose" | 17.1–18.3 | The recommendation stays; the procedure becomes the fetched rule `follow-ups.common-purpose` | Recommending a merge is a choice the agent is about to make |
| "Cleanup", "Before a close", "In every action" | 19.1–21.3 | Stay | Short boundaries |

The topic falls from 8,100 bytes to about 6,000.

### The text after the split

Paragraphs not shown are unchanged, word for word.

> **Start now.** Ask "start now?" only when waiting would cost work, as when ideas are to be merged into one sequence. The owner's "now" is a request to work on the follow-up's target now: print `./osgk rule sessions.from-a-follow-up` before you start its planner session. This session keeps its own target.

The paragraph "During execution" is removed.

> **Outside GOVERNED.** Work in DIRECT, OPERATE or READ-ONLY runs no action, so no route can commit a follow-up. When you notice an item there that belongs to a target, print `./osgk rule follow-ups.outside-governed` before you offer it to the owner.

The paragraph "In OPERATE" is removed from the topic.

> **Another repository.** An item that belongs to another repository, such as a defect of the Governance Kit noticed in a project (`routing.target`, "The repository"), is never a file in this project's list. Ask the owner whether to raise it in that repository. On a yes, print `./osgk rule sessions.another-repository` before you start anything there.

> **Common purpose.** When several ideas or changes share one larger purpose, recommend one idea with a sequence in their place, and name the cost: one trace table for each idea absorbed (`routing.close-with-a-trace`). Before you recommend it, print `./osgk rule follow-ups.common-purpose`.

The numbered list under "Common purpose" is removed from the topic.

### The two new rules

In the Rules catalogue of F, after `routing.follow-up-outcomes`:

```markdown
## follow-ups.outside-governed · A follow-up outside GOVERNED

**Status:**
draft

**Applies:**
fetched

**Summary:**
Outside GOVERNED no route can commit a follow-up: offer the item to the owner, and record it only through `idea.intent` on their yes. In OPERATE, follow the operation's own way of capturing such items when it has one.

**Statement:**
**Outside GOVERNED.** Offer the item to the owner, and say that it is lost as project context unless it is recorded. With the owner's yes, enter the `idea.intent` of the idea the item belongs to, or create that idea through "approve and leave for now". That action adds the follow-up.

**In OPERATE.** When the operation you are running is itself the project's way of capturing such items, follow that operation's own procedure (`routing.working-mode`, "OPERATE"). A defect or an enhancement noticed in the capability being operated belongs to the project that owns the capability: offer it as "Outside GOVERNED" says.

**Kit source:**
Split from the preamble topic `follow-ups`, paragraphs "Outside GOVERNED" and "In OPERATE", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20: an always-on rule may be split between what is always on and special conditions). The topic keeps the first sentence and the line that names this rule. Its Kit source gives the origin: the owner's direction of 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D9 to D12).

## follow-ups.common-purpose · Merging ideas that share a purpose

**Status:**
draft

**Applies:**
fetched

**Summary:**
Merge ideas that share one purpose only on the owner's yes: choose the idea that holds the sequence, let that idea's action merge the content, then close each other idea as absorbed with its trace table. Move the content before you close an idea.

**Statement:**
**The merge.** The merge takes in ideas only: an active change stays under the idea its origin entry names. On the owner's yes:

1. **Where the sequence lives.** Choose the idea that will hold the sequence and say which. If it is not the idea being worked on, add a follow-up for that idea naming the ideas to merge, and ask at once to switch. If the idea being worked on has nothing committed yet, add no follow-up and enter that idea's action with what was said (`routing.primary-idea-first`).
2. **That idea's action merges.** It adds one follow-up for each other idea to be merged, merges their content and creates the sequence.
3. **The other ideas close.** Each is closed as absorbed, with its trace table, by its own action (`routing.close-with-a-trace`). Move the content first: an idea closed before its content has moved cannot fill its trace table.

**Kit source:**
Split from the preamble topic `follow-ups`, paragraph "Common purpose", by change `adopt-outcome-cards` (roadmap item M3; owner, 2026-11-20). The topic keeps the recommendation, its cost and the line that names this rule. Its Kit source gives the origin: change `weight-design-catalogue`, design D2, which placed the paragraph in the static text, and mapping items H-X2 and O12 on moving an active change.
```

### The two session rules that no step cited

At the base `sessions.from-a-follow-up` and `sessions.another-repository` are `pasted`, and no step cites either. So no card carries them, and a session met them only as a name in the static text. Both become `fetched`, and the lines above name them with the command. Nothing else in `sessions.from-a-follow-up` changes.

`sessions.another-repository` gains one paragraph, after "A qualified checkout on this host":

> **What the new session enters.** It enters that repository's own `idea.intent`; until the Governance Kit runs these actions, it uses the kit's Improvement Capture workflow (`osgk-improvement-capture`).

Each of the two rules gets one more sentence at the end of its Kit source: "Made `fetched` by change `adopt-outcome-cards` (roadmap item M3): the preamble topic `follow-ups` names the situation and the command."

Roadmap item Sb says that these two rules "get a citing action or leave the delivered text". This example does not decide that for Sb. It makes the name that the static text already held into a line an agent can act on. Sb may still give either rule a citing step.

### The rows

In `trace/table/always-on.md`, section `follow-ups`:

| Sentences | Placement | What holds it now, and why | Trace |
|---|---|---|---|
| 1.1–8.1 | rule · kept | | |
| 8.2 | rule · shortened | "The owner's "now" is a request to work on the follow-up's target now" stays. The instruction to start the session is now the line that names `sessions.from-a-follow-up`, which holds the call. | owner 2026-11-15 and 2026-11-16 (change `design-routing-follow-ups-and-focus`, designs D9 to D12) |
| 8.3–11.1 | rule · kept | | |
| 12.1–12.3 | removed · repeats | Only `change.execute` acts on it. Its step `plan-executable` says it: "at each task boundary" and "take the blocked route". | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D10) |
| 13.1 | rule · kept | | |
| 13.2–14.2 | rule (follow-ups.outside-governed) · kept | Moved whole. The line "Outside GOVERNED" names the situation and the command. | |
| 15.1–15.2 | rule · kept | | |
| 15.3 | removed · repeats | `sessions.another-repository`, "Remove sensitive detail first" and "A qualified checkout on this host". The line in this paragraph names that rule. | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| 15.4 | rule (sessions.another-repository) · kept | Moved whole, under the lead "What the new session enters". | |
| 15.5 | removed · repeats | `sessions.another-repository`, "No qualified checkout". | owner 2026-11-16 (change `design-routing-follow-ups-and-focus`, design D12) |
| 16.1–17.1 | rule · kept | | |
| 17.2–18.3 | rule (follow-ups.common-purpose) · kept | Moved whole. The line "Common purpose" names the situation and the command. | |
| 19.1–21.3 | rule · kept | | |

Under "New text" of the same section:

| New text | Why | Source |
|---|---|---|
| "print `./osgk rule sessions.from-a-follow-up` before you start its planner session" | The line that names the fetched rule | owner, 2026-11-20 (`owner-direction.md`, "The next phase"); design D4 |
| "When you notice an item there that belongs to a target, print `./osgk rule follow-ups.outside-governed` before you offer it to the owner." | The same | The same |
| "On a yes, print `./osgk rule sessions.another-repository` before you start anything there." | The same | The same |
| "Before you recommend it, print `./osgk rule follow-ups.common-purpose`." | The same | The same |

In `trace/table/rules.md`:

- Section `sessions.from-a-follow-up`: one row, `1.1–5.2 | rule · kept`. Head: "Whole rule, now `fetched`. Named by the preamble topic `follow-ups`, 'Start now'."
- Section `sessions.another-repository`: one row, `1.1–6.1 | rule · kept`. Head: "Whole rule, now `fetched`. Named by the preamble topic `follow-ups`, 'Another repository'. It gains sentence 15.4 of `follow-ups`."
- Sections `follow-ups.outside-governed` and `follow-ups.common-purpose`: no row for a base sentence. Each head says which sentences of `follow-ups` the rule holds and which line names it.

### What the check confirms for this case

- Every kept sentence is word for word in the place its row names.
- Each of the four fetched rules is named with its command in the Statement of `follow-ups`, which is in the static text and so reaches every session.
- For rows 15.3 and 15.5, the rule named as the carrier is `fetched`, and the line that names it is in the same topic as the removed sentences.
- For row 12.1–12.3, the quoted words are on the card of `change.execute`. Group G6 rewrites that card and must keep them, because the check runs for every earlier group again.
- The static rule text is rendered again, and `agents-block check` passes on it.

## What follows the same way

- **Every other static item is sorted by the same three results:** stays; moves to one card; becomes a fetched rule with a line. The items are the five other topics of the static text and the eleven rules with `Applies: always` ([`../groups.md`](../groups.md), G2).
- **A rule that governs what a session may do before any action has started stays whole** unless a paragraph of it names a situation by the five tests: `routing.owner-messages`, `routing.working-mode`, `routing.target`, `routing.entry-action`, `routing.focus`, `sessions.planner` and `owner.requests` are of this kind.
- **The two topics that are not in the static text** are sorted too. `how-to-work` is printed on every card: its first line, "Read the always-on rules first", is corrected to say where they are, since the card no longer lists them. `how-to-read-a-step` is on no card and is not in the static text; its section says whom it reaches.
- **The static text is expected to be no larger than at the base** (38,133 bytes). That is an expectation, not a bar: a line that names a fetched rule is added only where text leaves.
- **Permitted changes to this example at execution:** the position of the new rules in the catalogue, and punctuation that the parser or the checker needs. A change to the words of a line, of a Summary or of what is moved returns to planning.

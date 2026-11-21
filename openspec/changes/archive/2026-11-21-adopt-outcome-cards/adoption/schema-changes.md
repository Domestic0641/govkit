# The schema changes

This file holds the text that goes into `openspec-kit2/schema/action-schema.md` (**S**). The schema changes only where the new shape of a card and the pattern for work handed on need it (roadmap item M3, Boundaries). Each entry names the section of S, says whether text is added or replaced, and gives the text. Section 11 of S, "Open points for the owner", gains one line for each entry, dated 2026-11-20 and naming this change.

The parser (`bin/lib/framework.mjs`), the renderer (`bin/lib/render.mjs`) and the checker (`bin/lib/framework.mjs`, `check`, and `bin/check-framework.mjs`) are brought to each section in the task group that applies it. [`../design.md`](../design.md), D6, lists what each must do.

| Section | Applied in | Why then |
|---|---|---|
| 1. A rule the agent fetches | Task group 2. The one paragraph on the always-on list goes in with the trial's patch `01`, in task group 4 | The parser must read `fetched` before any rule uses it |
| 2. Facts | Task group 6 (G3) | Invariants 10 and 19 hold only once the facts are sorted |
| 3. The text of a step | Task group 2 | It describes the trial's patch `00` |
| 4. The Self-check section | Task group 4 (G1) | It describes the trial's patch `01` |
| 5. Work handed on | Task group 2 | The parser must read `either` before any action uses it |
| 6. A returning action's card | Task group 7 (G4) | `research.execute` is the first card that needs it |

**Permitted changes at execution:** cross-references, numbering and the wording of a sentence that describes what the code does, when the code as built differs in a detail that changes no rule. A change to a rule stated here returns to planning.

## 1. A rule the agent fetches (§2, §8, §8b, §9)

**§2, row "Rules", replace the content cell with:**

> Every rule a step `Ref`s, shown by its `Applies` (§8b): a `pasted` rule in full the first time the session is given it and in one line after; a `linked` rule in one line naming the command that delivers it. A `fetched` rule is not shown: a line of a step, or of a rule the session holds, names its situation and the command that prints it. `Applies: always` rules are in the static instruction file; the card says so in one sentence.

**§8, catalogue table, row "Rules":** the item fields become `Status, Applies (always | pasted | fetched | linked), Summary, Statement, Kit source`, and the notes gain: "`fetched`: printed by the agent with `osgk rule <id>` when it sees the situation that a line on a card or in the static text names (§8b gives the test)."

**§8b, the delivery table, add one row after "pasted":**

> | A rule with `Applies: fetched` | By the agent, with `osgk rule <id>`, when it sees the situation that names the rule. | Nothing under the card's rules. The line that names it sits where the situation arises: in a step, or in a paragraph of a `pasted` or `always` rule. |

**§8b, replace the sentence "The card keeps the always-on list at the top, which is the second showing and keeps the rules in view at each action start." with:**

> The card does not repeat the always-on list. Under its heading `# Always-on rules` it holds one sentence: "The always-on rules and topics are in the session's instruction file, which was loaded when the session started. They apply to every step." The trial of roadmap item M2 ran with that sentence, and its reading found no behaviour that went against an always-on rule (change `trial-outcome-cards`, `evidence.md`). That is one run of one easy task.

**§8b, the paragraph "Every card shows the summary":** it becomes "Every card that pastes a rule, or shows it in one line, shows that rule's Summary: as the one line for a `pasted` rule given in full earlier in the session, and as the one line for a `linked` rule. A `fetched` rule's Summary is shown by `osgk rule` and by the front end."

**§8b, add after "When a rule is `linked`" and its companion paragraph:**

> **When a rule is `fetched` (owner, 2026-11-20).** A rule is `fetched` when it applies only in a named situation that is rare or special, and the agent can see that situation arise. `docs/placement-model.md`, "When a rule may be fetched", gives the five-part test. No command detects the situation: the agent recognises it from the line that names it and prints the rule with `osgk rule <id>`, which is one call. A rule is `fetched` for every card or for none. A rule that one action's ordinary path needs is `pasted`; where only part of a rule is special, that part is split off under its own id (`docs/placement-model.md`, "A card pastes a rule whole").
>
> **How a `fetched` rule is named.** At least one text that a session receives names the rule's id in a call of `osgk rule`: the text of a step, the Statement of a rule that is `always` or `pasted`, or the Statement of a preamble topic of the static text. The line gives the situation and what to hold back until the rule is read. No step lists a `fetched` rule in `Ref`, and the renderer never pastes one, also when a template names it. A `fetched` rule may name another `fetched` rule in the same way.
>
> **`fetched` and `linked`.** `linked` stays the narrower kind: a rule that applies only while one catalogued command runs, delivered in that command's output. No rule uses it. A command that detects a situation and prints the rule for it is listed in the roadmap under "After cutover".

**§9, invariant 9, add at the end:** "A rule with `Applies: fetched` is cited by no step's `Ref`."

**§9, add:**

> 18. Every rule with `Applies: fetched` is named, in a call of `osgk rule`, by the text of at least one step, by the Statement of a rule with `Applies: always` or `pasted`, or by the Statement of a preamble topic of the static text. A call of `osgk rule` in such a text names only catalogued rules and topics.

## 2. Facts: printed or fetched (§2, §8, §8b, §9)

**§2, row "Facts", replace the content cell with:**

> Every fact a step `Ref`s whose `Use` is `always`: its Definition and its value, which the action command observes and puts in the fact's slot. A fact whose `Use` is `selective` is not shown: the step that uses it gives the command that observes it.

**§8, catalogue table, row "Facts", replace the notes with:**

> What actions *read*. A fact is observed by a helper, or is a property of an entry an earlier action committed. `always`: printed. The action command observes it and prints it on the card of every action whose steps cite it. `selective`: fetched. The agent runs the observing command from the step, which gives the call. The Definition says what the value means, in at most 300 bytes of UTF-8 text (`docs/placement-model.md`, "Facts").

**§8b, add at the end:**

> **What a card shows of a fact (owner, 2026-11-20).** The card's `# Facts` section opens with one sentence: "The start of this action observed these values at the base that the run block names. Each fact says what its value means, then gives the value." Then each printed fact has its heading, its Definition and its slot. The label of the Definition, the fact's `Use` and the observing helper's paragraph are not shown. An action with no printed fact has no `# Facts` section. The helpers that a step lists under `Ref: helpers` are shown once each, under `# Helpers`.

**§9, invariant 10, add at the end:** "The action command fills a slot for exactly those facts."

**§9, add:**

> 19. A step names each fact in its `Ref` in its own text: a fact whose `Use` is `always` by its id in backticks, and a fact whose `Use` is `selective` by a call of the command that observes it. A fact's Definition is at most 300 bytes.

## 3. The text of a step (§3)

**§3, add after the first paragraph:**

> **The layout of a step's text (owner, 2026-11-20).** A step's text is a short opening line and then a list. Each item of the list opens with a bold lead that names its subject. An item may have one more level under it, for the items of a criteria list. An item of the first level never begins `- Word:` with a field's name, because the parser reads such a line as a field of the step. The parser keeps a line indented deeper than the step's text as text of the step.

**§3, "review", add at the end of the paragraph "Two kinds of review step":**

> A self-check in a producing action may instead be the Self-check section of the record that the action writes (§5). The action then has no review step for it and writes no review entry for it. A step that checks work returned by another action stays a step, and so does every review step of a gate review.

## 4. The Self-check section (§5)

**§5, add after "The review entry":**

> **The Self-check section (owner, 2026-11-20).** A record's template may end with a heading `## Self-check`. Under it the action that writes the record says what it checked, what is uncertain, and how the result differs from what the owner approved. The route refuses to commit an entry that is new in its commit and whose template has the heading while the section holds no line of text: `self-check-empty (retry-safe)`. For `change.propose`'s route `meaning written` the same holds for the Self-check section of the design. The command checks that the section is not empty and nothing more.

## 5. Work handed on (§3, §6a, §7, §9)

**§3, "delegate", replace the first two sentences and the `Invokes` line with:**

> Hands a bounded piece of work to the action that does it, and waits for its return. The caller side of a `return` route. Work that one action hands to another follows one pattern (owner, 2026-11-20): the calling action plans the work; it hands the work to the action that does it; that action returns; and the caller assesses the result, in the step that `Then` names.
> - `Invokes:` the action that does the work. Where that action's `Context` is `either` (§6a), the presiding agent chooses at this step whether it runs here or apart. Here, the session that hands the work on runs the action, which does all of the handed work. Apart, the presiding agent decides how many sessions to open, and may hand the whole, single units or groups to as many as it finds efficient; each unit starts the action in a fresh session.

**§6a, the `Context:` bullet, add a value:** `same | fresh | fork | either`, with:

> `either` (owner, 2026-11-20): the action does work that another action hands on, and the step or route that hands the work on chooses where it runs. *Here*: the session that hands the work on continues as this action, whatever its profile. *Apart*: one or more fresh sessions. The agent chooses by the size of the work, within the limits of rule `work.handed-on`: the execution of a change runs in the planner's session only for a simple change. When work comes back to the action later, rule `sessions.context` settles the session as for any action.

**§6a, add after the paragraph "The field is the default, and the route settles the session":**

> **The same in both forms (owner, 2026-11-20).** An action whose `Context` is `either` is the same action here and apart. It starts through its command, which admits it and renders its card; it writes its records or its drafts; and it leaves by its route. A `return` route commits nothing in either form: a route of the caller commits the drafts (§1). No stop is added or removed: an action with a `return` route has no stop here either, and a decision that only the owner can make goes back with its result (§4). So for a simple change one session may run the whole chain: the reviewed plan, `change.execute`, `execute.worker` and `review.delivery`. A change is simple when rule `review.isolation` gives it no isolated review. For any other change `change.execute` runs apart from the target's planner session.
>
> **A review in the same context.** When the session that presides over `review.delivery` is the session that ran `change.execute` for the delivery under review, the review is not independent, and its review entry says so. Rule `review.isolation` still decides when the review steps run in `review.worker`, whose `Context` stays `fresh`.
>
> **Built in two items.** Roadmap item Sb builds the hand-on from `idea.research` to `research.execute` in both forms, and item C5 builds those of execution, its tasks and the delivery review. Until an item builds a hand-on in the same context, the calling action keeps the step in which it does the work itself.

**§7, the paragraph on `Osgk-Context`, add:**

> For an action whose `Context` is `either`, the line is written each time the work is handed on. It names the action, the choice and the reason: `Osgk-Context: change.execute here, three small tasks`, or `Osgk-Context: research.execute fresh ×2, independent questions`. For a `next` or `re-route` route into such an action, the route's commit carries it. For a `delegate` step, the commit of the caller's route that carries the drafts does. The command that hands the work on writes the line. Roadmap item Sb builds it for research and item C5 for execution and its tasks. Until then no command writes it, and a built command reads `either` as `same`: `idea.research`, the one built caller, starts no `research.execute` and does the research in its step `conduct-here`.

**§9, invariant 7, add at the end:** "The invoked action's `Context` is `fresh` or `either`."

**§9, invariant 13:** the valid contexts gain `either`.

## 6. What a returning action's card shows (§2)

**§2, add under the table:**

> **Templates on a returning action's card.** An action whose only route is a `return` has no Records, so its card would show no template. Its card shows the template of each entry that its steps `Produce`, in the place where another card shows the templates of its Records.

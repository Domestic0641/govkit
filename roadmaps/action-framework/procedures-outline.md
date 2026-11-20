# Outline of the thirteen actions and the rules (2026-11-20)

This is an inventory, made before the roadmap items that redesign the action
cards were written. For every step of every action it says what kind of
content the step holds, where that content could live, and what it repeats.
It does the same for the rules, more coarsely.

It decides nothing. It removes nothing and adopts nothing. Each removal is
decided later, sentence by sentence, with a recorded reason: what the
instruction was for and what holds that purpose now
([the owner's direction](owner-direction.md), "How to read this file").

## How it was made, and its limits

- **Source.** `openspec-kit2/framework.md` at `main@49cbf14a7`, after the
  rule slimming.
- **Actions.** Every step of the thirteen actions was read in full. The
  routes were read for the four planning actions and skimmed for the rest.
- **Rules.** The 58 rules were read through their summaries, their
  sub-headings and the list of steps that cite them. Their statements were
  not read sentence by sentence here. The rule slimming's own tables
  (`openspec/changes/archive/2026-11-20-slim-rules-and-static-text/slimming/table/`)
  hold that reading.
- **One reader, no test.** This is one session's judgment. The reading that
  preceded the rule slimming was made the same way and overestimated the
  saving. Treat every size estimate here as a guess.
- **"A command could hold this"** means the reader sees no judgment in the
  text. It was checked against the code only where the table says "built".
  Nobody has costed any of it.

## Sizes

| What | Size |
|---|---|
| The thirteen action definitions | about 173 KB |
| Their Notes sections, which are design history and are not shown on a card | about 37 KB |
| Action text an agent receives | about 136 KB |
| of which step text | about 112 KB |
| The 58 rule statements | about 140 KB |

Step text by the kind of step: decisions and judgment 41 KB (22 steps);
writing and doing 25 KB (12); review 24.5 KB (17); reading first 18 KB (10);
handing work to another session 2.6 KB (2).

The first card of a planning session ("Define the objective") is about
72 KB: rules about 42 KB, the action's own text about 15 KB, record templates
about 8.5 KB, facts about 6.5 KB.

## The kinds used in the tables

| Kind | Meaning |
|---|---|
| Boundary | What may be written, an owner stop, "exactly as approved", a "never". |
| Judgment | A decision only the agent can make, and what it must weigh. |
| Criteria | The list a review checks a product against. |
| Shape | What a record or artifact contains. |
| Mechanics | Work a command does or could do: creating, checking, listing, recording facts. |
| Method | Advice on how to think or work. |
| Special case | Text that applies only on re-entry, after a correction, or in a rare situation. |

## What shows across the whole set

1. **The same skeleton three times.** The objective, the sequence and the
   protected meaning are each handled as: develop it; review it yourself;
   stop for approval; write it exactly as approved; review that the writing
   matches. The words differ and the pattern is identical. The plan follows
   it without the stop.
2. **Review criteria are written up to three times.** What a sound
   objective, solution or plan looks like appears in the step that develops
   it, in the same action's self-review step, and in the independent
   review. The description of a well-formed task is the same sentence in
   "Write the plan" and in "Review the planning".
3. **Two kinds of review step.** Seven steps check the agent's own work in
   the same session (two for the objective, one for the sequence, two for
   the meaning, one for the plan, and the meaning check). Two steps check
   work that came back from another session (returned research, returned
   tasks). The second kind is a real control. The runs showed the first
   kind written after the approval it was meant to precede.
4. **Stops carry rare paths.** At the objective and meaning stops, roughly
   40% of the text covers routing the idea elsewhere, withdrawing it,
   splitting it, and the table that must be filled to close it. An agent
   reads all of it every time and uses it rarely.
5. **Stops restate the follow-up rule.** Five stops describe which
   follow-up lists to present. The rule on settling follow-ups says the
   same, and the lists themselves are produced by a command.
6. **"Read first" steps list what the command already prints.** Most of
   the ten reading steps name records and facts that the starting command
   pastes onto the card.
7. **First-run text and special-case text are mixed.** About 80% of the
   first step of "Execute the plan" concerns re-entry, a revised plan or an
   archived change. "Write the plan" has a 1.7 KB paragraph for re-entry.
   The command knows which case it is in.
8. **"Complete the change" is mostly mechanics.** About 15 of its 21 KB of
   steps are guards, the archive, link rewrites, the integration check and
   the facts of the completion record. The current kit already has helpers
   for most of them.
9. **Steps restate the rules they cite.** One sentence of "Propose the
   protected meaning" restates five rules. The rule on review rigor is
   cited by 24 steps in 11 actions.
10. **Seven rules are cited by one action each, and two by none.** Details
    are in the rules tables below.
11. **The session rules mostly describe a command.** Eleven rules, about
    27 KB, largely say what the session command does. Much of that command
    is not built yet.

## The actions, step by step

Sizes are the step's body text. "Repeats" names the closest other home of
the same content.

### Define the objective (`idea.intent`): 7 steps, 9.8 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Read what exists | 1.2 KB | Mechanics, some judgment | The starting command prints the inventory, summaries and proposed ideas (built). The card keeps: read in full the specs the objective rests on; bring forward only proposed ideas that align. | The follow-up rule, "Proposed ideas", almost word for word |
| Develop the objective | 1.1 KB | Judgment, Shape | The card. The list of parts is the intent template's headings. Keep: decide inside the stated outcome and ask only about choices that change the objective's shape. | The template |
| Review the objective yourself | 1.2 KB | Criteria | A short section of the record. | Review rigor; minimum sufficiency; "Review the planning", first criterion |
| Approve (owner stop) | 2.75 KB | Boundary, Special case | The card keeps the stop and what approval is. The rare paths move to the output of the exit that uses them. The follow-up lists are printed at the stop. | Owner authority; protected meaning; closing with a trace; the follow-up rule |
| Write the entry | 0.8 KB | Boundary | The card: write exactly what was approved. | The next step |
| Review the written entry | 0.4 KB | Criteria | Merged with the step above, or the record section. | The step above |
| Record supplied evidence | 0.5 KB | Shape, Special case | The research report template. | The rule on validating evidence |

Not stated on the card today: separating must-haves from nice-to-haves,
which the owner names as central to this action.

### Plan and assess research (`idea.research`): 6 steps, 5.2 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Is research needed, and how much | 0.8 KB | Judgment | The card. | The research rules |
| Plan the questions (owner stop only when costly) | 0.5 KB | Judgment, Boundary | The card. The stop is a cost guard. | Four research and evidence rules |
| Conduct here or delegate | 0.4 KB | Judgment | The card. | The delegation rule |
| Answer the questions kept here | 0.4 KB | Method | One line pointing to the research worker's card. | "Conduct research", first step |
| Hand questions to a research worker | 0.3 KB | Mechanics | The session command builds the packet (not built). | The session rules |
| Review the returned research | 1.0 KB | Criteria, Boundary | The card: this checks returned work. | The round limit, in the rule on routing corrections |

The Purpose paragraph (0.8 KB) restates the research rules as "one decision
path".

### Conduct research (`research.execute`): 2 steps, 2.3 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Investigate | 1.0 KB | Method, Boundary | The card, or the research rules alone: the step is close to a copy of them. | Research sources and depth; validating evidence; exploratory or confirmatory |
| Report what is established | 0.8 KB | Shape, Boundary | The report template. Keep: never obtain a permission yourself; report the question as blocked. | The template |

### Propose the sequence (`idea.propose-sequence`): 5 steps, 4.4 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| One change or a sequence | 0.6 KB | Judgment | The card. | Change boundaries; the same step in "Propose the protected meaning" |
| Develop the sequence | 0.9 KB | Judgment, Shape | The card. The parts of an item are the template's. | Minimum sufficiency; sequencing |
| Approve the sequence (owner stop) | 0.7 KB | Boundary | The card. Follow-up list printed at the stop. | Owner authority; the follow-up rule |
| Write the sequence | 0.5 KB | Boundary | The card. | The same step for the objective and the meaning |
| Review the written sequence | 0.4 KB | Criteria | The record section. | The same step for the objective and the meaning |

A single change needs no approval today.

### Propose the protected meaning (`change.propose`): 7 steps, 12.4 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Develop the solution | 1.3 KB | Judgment, Boundary | The card. Keep: read the relevant specs in full; a conflict with an accepted spec goes to the owner; settle whether accepted behaviour changes, with the reason. | Five planning and evidence rules |
| Review the solution yourself | 1.4 KB | Criteria | The record section, or a section of the design. The overlap check against active changes could be listed by a command (helper exists). | "Review the planning"; the follow-up rule |
| Fix the change's name | 0.2 KB | Judgment | A field of the stop. | |
| One change or a sequence item | 0.7 KB | Judgment, Mechanics | The card, short. A command can refuse an item whose dependencies are unmet (helper built). | "Propose the sequence", first step |
| Approve the meaning (owner stop) | 3.5 KB | Boundary, Shape, Special case | The card keeps the stop, the effect envelope and what approval sets going. The presentation list is the proposal and design headings. Rare paths and follow-up lists as for the objective. | Protected meaning; owner authority; closing with a trace; the follow-up rule |
| Write the proposal and design | 2.6 KB | Mechanics, Boundary | One command creates the branch, worktree and folder and says where to write (helpers built). The card keeps: write both whole, exactly as approved; frozen afterwards. | The planner-session rule |
| Review the written meaning | 0.3 KB | Criteria | The record section. | The same step for the objective and the sequence |

### Write the plan (`change.write`): 5 steps, 11.7 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Read the approved meaning | 0.7 KB | Mechanics | The starting command prints the chain. | |
| Decide and draft the documentation | 2.5 KB | Method, Boundary | The card keeps: the planner drafts the documents whole, and each draft is kept in the change folder. About 70% is a method for writing a procedural document. | The documentation rules |
| Write the specs and tasks | 4.9 KB | Boundary, Shape, Special case | The card keeps: the proposal and design are frozen; spec changes follow the design's statement; a ticked task is never edited. The shape of a task is the tasks template plus a readiness check. The re-entry paragraph is shown only on re-entry. | Live behaviour checks; least elaborate method; "Review the planning" |
| Review the plan yourself | 1.0 KB | Criteria | The record section, or the readiness check. | The step above, nearly word for word |
| Does the meaning still hold | 1.2 KB | Boundary | The card: do not redesign and do not stop for the owner; record an open line and leave by the findings exit. | |

Today the planner marks each task with the level of executor it needs and
whether it needs a fresh worker. The executor follows the marks. So the
delegation decision is currently made in planning.

### Review the planning (`review.planning`): 8 steps, 11.3 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Read the chain | 1.4 KB | Mechanics, Judgment | The starting command prints the chain. Keep: after a correction, repeat only the checks it invalidated. | Review rigor; "Review the delivery", first step |
| Six criteria steps: objective sound; research settled; solution follows; done items reached; plan faithful; effects and sequence | 6.1 KB | Criteria | One list of criteria per artifact, used by the author and the reviewer. | The authoring actions' own steps and self-reviews; six or more rules |
| Execute now, or hold | 1.3 KB | Boundary | The card: no owner stop; authority is the approval of the meaning; "plan only" holds. The ledger knows both facts. | Owner authority |

### Execute the plan (`change.execute`): 6 steps, 12.9 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Are the tasks done | 2.9 KB | Boundary, Special case | The card keeps: a tick is never removed; done means every task ticked and verified. The re-entry cases are shown only when they apply. Ticks without evidence could be listed by a command. | |
| Can the plan be executed as written | 2.0 KB + a 1.9 KB list of blocking causes | Boundary | The card. This is the line between what the executor may fix and what it must send back. It is stated twice here and again in a rule. | Bounded recovery |
| Which tasks next, here or delegated | 1.1 KB | Judgment, Mechanics | The card, short. The packet is built by the session command (not built). | The delegation rule |
| Do tasks here | 0.3 KB | Pointer | As it is. | The worker's card |
| Hand tasks to workers | 1.2 KB | Mechanics, Judgment | Keep: inspect what the worker actually did before acting on its reply. The retry after a temporary stop is the session command's. | The rule on waiting for a session |
| Verify each returned unit | 1.9 KB | Criteria, Shape, Mechanics | The card: this checks returned work. The evidence fields are a template. The progress line could be printed when a task is ticked. | The documentation rules; "Review the delivery" |

### Carry out tasks (`execute.worker`): 2 steps, 3.1 KB

Mostly boundary: do the task exactly as written, never change the plan,
return blocked when the packet is incomplete. The fields of the evidence
entry are a template and repeat the step that verifies them.

### Review the delivery (`review.delivery`): 4 steps, 8.4 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Read the delivery | 1.3 KB | Mechanics, Judgment | As "Read the chain" above. | "Review the planning", first step |
| Tasks, requirements and behaviour | 1.9 KB | Criteria, Special case | Criteria list. About a third covers a correction to an archived change. | |
| Documents match the plan | 1.7 KB | Criteria | Criteria list, shortened to what the documentation rules do not say. | The documentation rules; a sentence of "Execute the plan" verbatim |
| The outcome is evidenced | 1.9 KB | Criteria | Criteria list. | Validating evidence; alignment with the outcome |

### Review in isolation (`review.worker`): 2 steps, 1.5 KB

Small and nearly all boundary: read only the packet, decide nothing, return
findings. No change suggested.

### Dispose of findings (`review.dispose`): 3 steps, 8.1 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Read the open items | 0.8 KB | Mechanics | The starting command pastes them (built for the planning actions). | |
| Verify each finding | 2.4 KB | Judgment | The card. | The rule on routing corrections; the follow-up topic |
| How far back does each reach (owner stop only at the round limit) | 3.6 KB | Judgment, Boundary | The card. The round count is reported by a helper (built), and the exit could refuse a third unattended round. | The rule on routing corrections, cited by this action alone |

This card and the rule on routing corrections (6.7 KB) say the same thing
twice. Together they hold the owner's principle that a finding goes back to
the action where the decision was settled.

### Complete the change (`change.complete`): 6 steps, 20.7 KB

| Step | Size | Kind | Where it could live | Repeats |
|---|---|---|---|---|
| Owner acceptance (owner stop) | 5.1 KB | Boundary, Mechanics | The card keeps: one result for each done item; a waiver is never a pass; acceptance is never inferred; say what a yes sets going. A command can print the evidence for each done item, the follow-up lists and the sequence status. | The follow-up rule; cleanup |
| Ready to archive | 4.1 KB + a 1.6 KB list of blocking causes | Mechanics | One readiness check that prints a result for each guard. The card keeps what to do when one fails. | Helpers of the current kit |
| Resolve before the archive | 0.2 KB | Pointer | As it is, or shown when a guard fails. | Three recovery rules cited only here |
| Archive | 1.1 KB | Mechanics | A command. | |
| Links and the integration check | 1.8 KB | Mechanics | A command. | |
| Record completion | 3.3 KB | Mechanics, Judgment | A command writes the facts. The agent states each success measure as confirmed or pending. | |

## The rules

"Cited" is the number of actions and steps that name the rule.

### Cited by one action or none

| Rule | Size | Cited by | Suggestion |
|---|---|---|---|
| Routing corrections | 6.7 KB | "Dispose of findings" | One home, with that card. |
| Continue or stop | 1.9 KB | "Dispose of findings" | Check whether every action needs it; if so it belongs in the always-on text. |
| Cleanup at every integration | 3.3 KB | "Complete the change" | With that card, and largely the cleanup command's. |
| Mechanical resolution; spec restoration; archived change | 2.1 KB together | "Complete the change" | Shown when the situation arises. |
| Compose what exists | 1.4 KB | "Propose the protected meaning" | Into that card, as one or two sentences. |
| A new planner session from a follow-up | 1.2 KB | none | Needs a citing action when the session routes are built, or leaves the delivered text. |
| A session in another repository | 1.2 KB | none | The same. |

### Cited most widely

| Rule | Size | Cited | Note |
|---|---|---|---|
| Review rigor | 3.3 KB | 11 actions, 24 steps | Cited by every self-review step. Fewer citations if self-reviews become a record section. |
| Resume, branch or fresh | 3.0 KB | 10 actions, 14 steps | The exit command settles this; candidate for the command's output. |
| Owner authority | 6.8 KB | 9 actions, 15 steps | Core boundary. Large. |
| Validating evidence | 3.0 KB | 9 actions, 11 steps | Core judgment. |
| Protected meaning | 3.9 KB | 7 actions, 16 steps | Core boundary. The stops restate it. |
| Minimum sufficiency | 4.2 KB | 7 actions, 12 steps | Core judgment. The phrase appears 16 times in the file. |
| Bounded recovery | 4.8 KB | 7 actions, 12 steps | Core boundary for execution and completion. |
| Explore stance | 1.7 KB | 6 actions, 12 steps | Method. Cited by review steps where it applies only at the highest rigor. |

### By family

| Family | Rules | Size | Reading |
|---|---|---|---|
| Routing | 10 | about 25 KB | Mostly always-on: how to read an owner message, mode, target, focus. Not tied to cards. |
| Sessions | 11 | about 27 KB | Mostly describes the session command. The largest candidate for moving into code as that command is built. |
| Planning | 7 | about 20 KB | Judgment. The core of what text must hold. |
| Evidence and research | 8 | about 18 KB | Judgment, with some method for rare activities (experiments, live behaviour checks). |
| Review | 3 | about 11 KB | Routing corrections belongs with its one card. |
| Recovery | 4 | about 7 KB | Bounded recovery is shared; the other three are special cases of completion. |
| Owner | 4 | about 12 KB | Boundary. |
| Verification, documentation, coding, delegation, roadmap, privacy | 11 | about 20 KB | Mixed. The documentation rules are restated at length by three steps. |

## A rough sense of scale

Of the 112 KB of step text, by this reading:

- about 30 KB is mechanics that a command does or could do, half of it in
  "Complete the change";
- about 20 KB repeats a rule or another step;
- about 12 KB is special-case text that could be shown only when it
  applies;
- about 50 KB is boundary, judgment, criteria and shape that a card or a
  template must hold in some form.

These figures are guesses from one reading. The first three overlap, and
moving text into a command only helps where the command is built.

## What the placement model must settle

1. **One home for review criteria.** Whether what a good objective,
   solution or plan looks like is stated once for each artifact and used by
   both its author and its reviewer, and where.
2. **Self-review.** Whether the seven steps that check the agent's own
   work become a section of the record, and what that section asks. The two
   steps that check returned work stay.
3. **The shared skeleton.** Whether "develop, approve, write exactly as
   approved" is stated once for the objective, the sequence and the
   meaning.
4. **Rare paths at a stop.** Whether text for routing elsewhere,
   withdrawing and splitting is delivered by the exit that uses it. That
   needs the exit to print it.
5. **Special cases.** Whether re-entry and archived-change text is shown
   only when the command sees that case.
6. **Rules with one citing action.** Fold into the card, or keep separate
   for a reason.
7. **Rules the steps already state.** Where a step states a rule's content
   clearly, whether the citation goes, the step shortens, or both stay for
   a reason.
8. **Completion as commands.** How much of "Complete the change" becomes
   commands, decided by the item that builds it.
9. **Session rules.** How much of them becomes the session command's
   output as it is built.
10. **Questions already with the owner.** Who decides delegation in
    execution; one session for simple work; small revisions in the
    planner's context; and whether the objective card should name
    must-haves and nice-to-haves.

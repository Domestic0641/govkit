# Action schema

The schema of the action framework (agent, 2026-10-24, from the owner's direction of
2026-10-23/24). It supersedes `card-template.md` and the Decisions list in
`framework.md`'s preamble. The parser (`bin/lib/framework.mjs`)
and the browser tool implement exactly what this document states; the header
comment there points here rather than restating it.

## 1. What an action is

An action is one unit of governed work. It is invoked by a command, worked by an
agent, and left by a route. The procedure is the core of the action: it is what
the agent does. Everything else either feeds the procedure (facts, rules,
helpers), is produced by it (records, mutations), or leaves it (routes, stops).

### Lifecycle

```
command (mechanical)                             agent (semantic)
────────────────────                             ────────────────
1. commit the preceding route
   (its writes, the source action's records,
   trailers naming them)
2. run the action's helpers
   (worktree, observe always-used facts, ...)
3. render the action:
   procedure, rules, observed facts, templates  → 4. work the procedure
                                                   (observe, judge, act, delegate;
                                                    stop for the owner where a step says so)
                                                 5. choose a route and run its command
```

Everything mechanical lives in commands. Everything that takes judgment lives in
the rendered procedure.

**One call for a transition.** The agent takes a route by running the
command of the action it is in, with the route's name. That one call does
steps 1 to 3: it commits the route, and when the target action is built and
continues in the same session, it runs that action's helpers and renders it.
So a route is committed also when its target is not built yet or runs in
another session. Change `planning-action-commands` (roadmap item C3b) built
it this way.

### The one commit invariant

> Steps only change the working tree. Nothing is committed until a route is
> taken, and the route's commit is the record of the transition.

Consequences:
- No committed mutation before the action's last owner stop.
- Act steps mutate the worktree; they never commit. (`osgk-change-execute`
  makes one `execute:` commit at the end, through its route, and so does every
  other action.) The one step that also creates something outside the working
  tree is `change.propose`'s `write-meaning`, which creates the change's branch
  and worktree (§3, `act`); creating them is not a commit.
- A `return` route commits nothing: its drafts are committed by a route of the
  caller.
- `git log` is the routing log. There is no separate log; see §7.

## 2. Sections of an action

In file order. Derived sections are not stored; the tool renders them.

| Section | Stored | Content |
|---|---|---|
| Purpose | yes | One or two sentences. What the action achieves; nothing about how. |
| Context | yes | The session the action runs in: fixed or contingent on a record entry field (§6a). |
| Profile | yes | The agent profile it renders for: fixed or contingent (§6a). |
| Isolation | yes | On the two gate review actions only (`review.planning`, `review.delivery`): `by review.isolation`, so their review steps run in `review.worker` when that rule says isolate (§6a; owner, 2026-10-26). Absent elsewhere: self-check reviews are never isolated. |
| Procedure | yes | Numbered steps, each of one type (§3). The core. |
| Records | yes | The entries the action must leave drafted on completion, each naming its producing step(s). Committed by whichever terminal route is taken (§5). |
| Routes | yes | How the action is left (§6). |
| Stop conditions | derived | Every `Stop` on a step, collected: condition and what is asked. |
| Reviews | derived | Every review step, collected: what it checks, against what, its isolation, and the line it leaves in the action's review entry (§3, owner 2026-10-26). |
| Rules | derived | Every rule a step `Ref`s, shown by its `Applies` (§8b): a `pasted` rule in full the first time the session is given it and in one line after; a `linked` rule in one line naming the command that delivers it. A `fetched` rule is not shown: a line of a step, or of a rule the session holds, names its situation and the command that prints it. `Applies: always` rules are in the static instruction file; the card says so in one sentence. |
| Facts | derived | Every fact a step `Ref`s whose `Use` is `always`: its Definition and its value, which the action command observes and puts in the fact's slot. A fact whose `Use` is `selective` is not shown: the step that uses it gives the command that observes it. |
| Commands | derived | The action command, the route commands, and every helper a step `Ref`s, each shown by the first paragraph of its Definition (§8); the command says the rest at use. |
| Notes | yes | Free text, after the routes. |

**Templates on a returning action's card.** An action whose only route is a `return` has no Records, so its card would show no template. Its card shows the template of each entry that its steps `Produce`, in the place where another card shows the templates of its Records.

Retired: Decisions (now judge steps with ids), Agent profile as a free field
(now `Profile`, §6a), route `Context transition` (now `Context` on the action,
§6a), OpenSpec skill composed (a helper or a `Ref` on the step that uses it).

## 3. Steps

A step has: a label (a short slug, unique within the action, for example
`develop-objective`, `approve`), a type, a sentence, and type-specific fields.
Steps are numbered for reading, but every reference (routes, `Ref: step`,
blocker entries, Records) uses the label, so numbering can change freely.
Renaming a label is an edit the tool propagates. Five types, a closed set, because each carries different fields and
different checks (`review` added 2026-10-26).

**The layout of a step's text (owner, 2026-11-20).** A step's text is a short opening line and then a list. Each item of the list opens with a bold lead that names its subject. An item may have one more level under it, for the items of a criteria list. An item of the first level never begins `- Word:` with a field's name, because the parser reads such a line as a field of the step. The parser keeps a line indented deeper than the step's text as text of the step.

### observe
Reads something; changes nothing. Research is mostly observe steps.
- `Ref:` facts (by id) and helpers (by id) the step uses.
- `Produces:` optional, a record entry draft (for example a research report).

### judge
Applies rules to facts and settles something. Two sub-cases, distinguished by
whether the step has an id:

**Developing content** (no Options). The agent works something out, usually with
the owner. The objective is one: it is elicited, not chosen, and its wording
selects no route. Not a decision.
- `Ref:` facts, rules, helpers.
- `Produces:` the record entry draft the step contributes to.
- `Stop:` optional (§4).

**Deciding** (has `Options`). The agent chooses among alternatives, and the choice selects a
route, needs the owner, or commits protected meaning (solution, single change or
sequence, target name). This is what the preamble called a decision.
- `Options:` the possible answers.
- `Ref:` facts, rules, helpers.
- `Stop:` optional (§4).
- `Produces:` optional, the entry the answer is written into.
- Every deciding step must be named by a route's `Decided by`, or have a
  `Stop`, or `Produce` an entry. Otherwise it is procedure and loses its Options.

### act
Changes the working tree as the action's work (implementation, writing an
artifact in place). Never commits. The act step that writes an approved entry
follows the stop that approved it and writes exactly what was approved; it may
create the artifact's folder (the change folder at `change.propose`; owner,
2026-10-25) and, at `change.propose`'s `write-meaning`, the change's branch
and worktree, through helper `worktree` (item P: owner, 2026-11-17, placement
decision, option 3; change `adopt-placement-decision`, design D1). The
folder is then written inside that worktree, and the route commits it there.
- `Ref:` the plan, tasks or template the step follows; helpers.
- `Mutates:` what changes, as a class ("worktree files per task N", "the
  proposal artifact").
- `Blocked if:` optional (§6, `blocked`).

### delegate
Hands a bounded piece of work to the action that does it, and waits for its return. The caller side of a `return` route. Work that one action hands to another follows one pattern (owner, 2026-11-20): the calling action plans the work; it hands the work to the action that does it; that action returns; and the caller assesses the result, in the step that `Then` names.
- `Invokes:` the action that does the work. Where that action's `Context` is `either` (§6a), the presiding agent chooses at this step whether it runs here or apart. Here, the session that hands the work on runs the action, which does all of the handed work. Apart, the presiding agent decides how many sessions to open, and may hand the whole, single units or groups to as many as it finds efficient; each unit starts the action in a fresh session.
- `Passes:` information items handed to the worker.
- `Expects:` the `drafts` items the worker leaves.
- `Then:` what this action does with the result (usually the next step).
- `Blocked if:` optional.

Routing is not a step. It is the Routes section, and happens after the last step.

### review (owner, 2026-10-26; a field on steps earlier that day, a step type since the evening)

Checks the output of earlier steps and leaves a line in the action's review entry. It follows the steps whose output it checks, so it can be placed anywhere in the procedure: after the judgment that develops the meaning and before the approval, for the semantic check; after the act step that writes, for the fidelity check. A step whose output is a Record or a mutation is normally followed by one.
- The sentence is the criteria, as observable claims, in prose. What they refer to is named in the structured fields, not in the prose, so the tool can check it and the editor can pick it.
- `Of:` the earlier steps whose output is checked. Naming itself or a later step is an error.
- `Against:` the catalogue entries the product is checked against (the intent's done items, the research plan and reports, the proposal and design, the tasks, the evidence). The approval a written entry is checked against is that entry's own header, so it needs no separate reference.
- `Ref:` the rules applied (`review.rigor` and the rules the criteria rest on).
- `Produces:` the action's one `review` entry (§5), to which the step adds its line. Required.
- `Blocked if:` optional (the worker returned nothing usable).
A review step has no Options and no Stop: it reports; `review.dispose` decides. Isolation is not the step's: the two gate actions carry it (§6a); a review step in any other action is a self-check and runs in that action's context.

Two kinds of review step. A **self-check** sits in the producing action after the step it checks (the developed objective before the approval, the written entry after the write, the plan's fidelity to the design, each worker's unit before it is ticked); its findings are local by the Records test and are corrected there. A **gate review** is its own action, `review.planning` (the whole chain from objective to tasks, then whether execution starts or the plan is held) or `review.delivery` (the delivery against the plan, producing the evidence per done item that acceptance reads); nothing there is the action's own Record, so every finding is prior and goes to `review.dispose`. This is where principle 10 bites: the reviewer that may change nothing is a different action from the writer. A self-check in a producing action may instead be the Self-check section of the record that the action writes (§5). The action then has no review step for it and writes no review entry for it. A step that checks work returned by another action stays a step, and so does every review step of a gate review.

**Batches and interruption (owner, 2026-10-26).** Consecutive review steps run as one batch. An open line stops the procedure at the first non-review step that follows it, and the findings route leaves there; the agent does not carry a known prior finding into an approval or a write. Local findings never interrupt: they are corrected in place. `review.dispose` receives the whole entry, so a batch's open lines are disposed together.

### 3a. Findings and the review entry (owner, 2026-10-26)

Each review step's line records what was checked, against what, at which coverage and rigor, and a result: `pass`; `corrected` (what was found, what changed, the attempt count); or `open` (the finding with its claim, evidence, confidence or limitation, smallest remedy and affected surface). A finding is **local** when its remedy changes only this action's own Records (§5): the action corrects it within `recovery.bounded` and the round limit and marks the line `corrected`; a fidelity finding is a rewrite under the existing approval, a substance finding re-enters the approval stop. A finding is **prior** when the remedy would change an entry an earlier action committed or questions a judgment this action inherited: it stays `open`. The review that generates findings never fixes anything outside its own action, never routes and never approves; `review.dispose` decides what reaches back (§6). An incoming finding addressed to this action (§6b) is treated exactly like one of its own. Review steps are collected in the derived Reviews section, as stops are.

Ordering is advice, not a rule. Observe → judge → act → route is the usual
shape, but judgment that reopens observation (a sufficiency challenge that
changes the objective), research whose work is observation, and execution that
interleaves judgment and action are all legitimate. The invariant in §1 is
what the tool enforces.

## 4. Stop conditions

A stop is always at a step, so it is stored on the step and collected in the
derived section. Two fields:
- `Stop:` the condition: `always`, or `only if <condition>`.
- `Ask:` what the owner is asked: `approve <entry or thing>`, `choose <options>`,
  `answer <question>`. Approval of an entry names the entry it approves, so
  "approve the intent entry" makes the objective's approval refer to the
  record that will be committed.

**Batching rule (owner, 2026-10-24; wording 2026-10-25, after the planning 5a
audit).** When several things need the owner's answer, whether questions or
decisions, ask them all at one stop. Ask in separate stops only when an earlier
answer could change or reframe a later question, or when the owner asks to go
step by step. This holds across steps too: an action with two stops whose asks
are independent merges them into one. The owner may answer part; the step
continues until all are answered. The rule `owner.requests` (always applies)
states this for the agent, for discovery questions in conversation as well as
for stops; the schema states it for the writer of the action. The owner's reply
returns to the same step. A stop is not a route.

**Approve, write, review (owner, 2026-10-25).** A protected entry is
developed in conversation, approved at a stop, written by an act step after
the stop, and then reviewed as a written artifact against the approval.
`review.dispose`, the one Stage 2, therefore holds no owner approval of a
finding. Execution follows the approval of the meaning: when the plan passes, `review.planning` settles from that approval whether execution starts or the plan is held, and asks nothing more (owner, 2026-11-16); `review.dispose` stops only at the round limit, when two correction
rounds have run unattended and the owner continues another round or decides
the open findings themselves (owner, 2026-10-27, remediation R1+R5).

**Where a step may stop.** An action stops for the owner only at a step
whose `Stop` permits it, and asks what its `Ask` states: an approval,
feedback, a clarification or any other reason the step names. The action
stops there, asks, and continues with the answer. A step whose own
instruction develops content with the owner in conversation asks within
that work, and that is not a stop; the rest of this paragraph governs a
need outside that work. At any other step the action does not stop to ask.
An owner decision, permission or direction needed there is outside the
action's current scope, so the action cannot complete within it: the need
is a blocker. The action takes the `blocked` route (§6), and its `blocker`
entry names the owner question as what would unblock it. A worker has only
its return route: it returns the need with its result, and its caller
handles it as its own.

`review.dispose` stops only at the round limit, so it never asks the owner
about one item itself. It routes the blocker, like any accepted item, to
the earliest action whose stop can ask it: the approval stop of the layer
the need bears on, for example `idea.intent` for the objective,
`idea.propose-sequence` for the sequence, `change.propose` for the meaning
and the effect envelope. That action runs from its first step with the
blocker as an open item (§6b), and its approval stop asks the owner even
when what was approved is otherwise unchanged: an owner question routed to
the stop is the one exception to the rule that an unchanged approval is not
re-asked (§6b). A need that no stop can ask is a gap in the action set,
corrected through the governed path; it is not a stop in disposition.

## 5. Records

What the action must leave drafted when it completes. Each line: `record-id ›
entry` and the step(s) that produce it. On completion every record has a draft
in the working tree; the terminal route commits them all.

Two kinds of written entry, kept apart because they are written at different
times and depend on different things:
- **Action records** (this section): required output of the work; committed by
  every terminal route. The intent entry of `idea.intent` is one.
- **Route writes** (on the route): written by the transition and only if that
  route is taken. The sequencing decision entry that `idea.propose-sequence`'s
  single change route writes is one (the parked disposition was the example
  until 2026-10-27, when the owner removed the parked state). So is the removal of an earlier version of a conditional record when the route leaves its condition unmet: `idea.propose-sequence`'s single change route, taken on a correction that left the sequence with one item, rewrites the idea artifact without its sequence entry; the record is absent on that run (invariant 4) and the removal is the route's own write (invariant 5a).

A route lists only its own writes. It may not list an action record as its own
write, and it may not depend on an entry that no step produces.

**The review entry (owner, 2026-10-26).** Every action with a review step has `<ledger> › review` among its Records: one entry per run, drafted in the working tree as the procedure runs, holding one line per reviewed step and per incoming finding in its final state, committed by the terminal route. It is the proof that the review happened and why the action left by the route it took. Intermediate states of a corrected line are not kept; the attempt count and one sentence on what changed are.

**The Self-check section (owner, 2026-11-20).** A record's template may end with a heading `## Self-check`. Under it the action that writes the record says what it checked, what is uncertain, and how the result differs from what the owner approved. The route refuses to commit an entry that is new in its commit and whose template has the heading while the section holds no line of text: `self-check-empty (retry-safe)`. For `change.propose`'s route `meaning written` the same holds for the Self-check section of the design. The command checks that the section is not empty and nothing more.

**Conditional records (owner, 2026-10-25).** A record whose producing step
may not run is conditional, and the Records line names the condition in text
("only when evidence was supplied", "only when the work is a sequence",
"only on start now"). A terminal route commits the records that a producing
step has written to the working tree. Content developed in conversation by a
judge step is not yet in the working tree; the act step after the approval
writes it (M1). So a re-route taken before that write, or an owner escape at
the approval stop (route elsewhere, withdraw; owner, 2026-10-25), commits
nothing for that record, and a conditional record whose condition did not
hold is simply absent. Examples: `research › report` at `idea.intent`,
`idea › sequence` at `idea.propose-sequence`, `change › proposal` and
`design` at `change.propose`, `change › drafts` at `change.write`, and the
`idea-ledger › review` entries of `idea.research` and `idea.propose-sequence`.
Every conditional record is a Records line of `framework.md` with a `when:` part.
Like the blocker entry, a follow-up is a conditional record of every action that is stated once in the preamble (`follow-ups`) and is listed in no action's Records. The action writes or changes the file through helper `follow-up`, and its terminal route commits it to the `ideas` branch.

**The `when:` part.** A conditional record carries its condition as a
`when:` part at the end of its Records line, after the producing steps:
``- `research` › report — `record-evidence` · when: evidence was supplied``.
The part holds the condition text itself, the sentence the line names for
the agent; the agent reads it as before, and the text is what the condition
means. The tool reads the part only to know that the record is conditional:
it shows the condition with the record, and it accepts a terminal route that
leaves before the producing step ran (invariant 4). The tool never evaluates
the condition; whether it held is the agent's reading at the step. A Records
line without the part names an unconditional record.

## 6. Routes

As now, with one new kind. Each route: name, target, `Kind`, `Decided by`,
optional `Command`, `Information`.

- `Kind: next` — invokes the target action; its command commits this transition.
- `Kind: re-route` — the work belongs elsewhere; a deciding step said so.
- `Kind: end` — the target is an outcome (`withdrawn`, `held`, `archived`); the
  route command commits. (`parked` was one until 2026-10-27: there is no parked
  state; an action's terminal route commits its records and the owner returns
  to the idea when they choose.)
- `Kind: return` — control goes back to the caller; commits nothing; its
  `drafts` items are written by a route of the caller. An action that returns
  has that one route only. Its `Decided by` must name a judge step: the worker
  returns only when it has judged the result complete.
- `Kind: blocked` — the action cannot complete and the cause is not one of its
  decisions: a fact cannot be observed, a prerequisite entry is missing, a
  worker returned nothing usable, the owner withdrew, an owner decision,
  permission or direction is needed at a step that cannot stop (§4). Writes a
  `blocker` entry
  (what stopped, at which step, what would unblock it; append-only) and goes to
  `review.dispose`, the one Stage 2, which decides it in planning context
  (owner, 2026-10-26; earlier the routing layer). On re-entry the blocker is
  one of the open items (§6b) and the procedure runs from its first step like
  any other entry (owner, 2026-10-27; earlier, resumption at the blocked step). Every action has one `blocked` route; it is stated once in the
  preamble and not repeated unless an action overrides the target. A step with
  `Blocked if` is what names the cause.
- **Default `findings` route (owner, 2026-10-26).** Every action also has one
  `re-route` to `review.dispose`, stated once in the preamble, taken when the
  procedure ends with an `open` line in its review entry (§3a). A terminal
  route cannot be taken while a line is open (invariant 14).

`Decided by` names deciding steps (by label) and the answer that selects
the route. An answer matches an option by prefix (`gaps` matches `gaps (another
round)`). A route may be decided by more than one step. It may also name any
step with no answer: a precondition, "once this step is done" (so "meaning
drafted" is decided by the step that develops the meaning, and a return route by
the worker's judge step). A re-route may leave mid-procedure; its `Decided by`
says from where.

Route `Information` has four modes: `writes` (an entry this route alone
writes), `sets` (a property value on one of the action's Records, which every
terminal route commits but this route marks: `sets \`change-ledger\` ›
review: result = corrections`), `passes` (an item that already exists,
handed on) and `drafts` (return routes only).

**Route commands (owner, 2026-10-26).** A route of any kind
may name a route command (`Command: <id>`) when the transition has an effect
the target's action command does not have: stopping a live execution, for
example, when a correction reaches the plan or earlier. Its effects stay in
the Commands catalogue (§8); a route carries no Effects field of its own. An
`end` route's command is the one that commits it.

Routes carry no context or profile: the target action settles both at its
start (§6a).

## 6a. Context and profile

An action declares the session it runs in and the agent profile it renders for.
Its command settles both at step 2 of the lifecycle, from the action's own
settings and the records, before rendering. Routes do not carry them.

Two stored fields on the action, each a fixed value or contingent:

- `Context:` `same` (the session of this action's profile for this target: for a `planner` action, the target's planner session, whichever session took the route; when that profile has no open session for the target, one is started) | `fresh` (a new session with the payload only) | `fork` (a new session that starts from a copy of another session's conversation, which is left as it was) | `either` (owner, 2026-11-20): the action does work that another action hands on, and the step or route that hands the work on chooses where it runs. *Here*: the session that hands the work on continues as this action, whatever its profile. *Apart*: one or more fresh sessions. The agent chooses by the size of the work, within the limits of rule `work.handed-on`: the execution of a change runs in the planner's session only for a simple change. When work comes back to the action later, rule `sessions.context` settles the session as for any action. How many sessions a delegation opens is the delegate step's business (§3): the presiding agent decides the units, and each unit starts the worker with the worker's own `Context`. A unit that is handed back to the worker that did it continues in that worker's session (rule `sessions.context`).
- `Profile:` the profile rendered for (Profiles catalogue: planner, researcher,
  reviewer, executor, ...).

Fixed: `Context: fresh`. Contingent: a record entry field and a mapping that
covers every value:

```
Context: by `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

A contingent `Profile:` takes the same form; no action uses one yet.

When the entry a contingency reads can be in either of two records, the
contingency names both records, with the entry and property once:

```
Context: by `idea-ledger` or `change-ledger` › review disposition.coverage → effectively new: fresh | new: same | bounded: same | unbounded: same
```

The command reads the entry for the open line addressed to this action
(§6b), in whichever record holds it: the review disposition entry that
`review.dispose` wrote for that line, in the idea ledger for a line raised
against the idea or in the change ledger for a line raised against the
change. Both records declare the
same entry and property, and the mapping covers the property's values once.
`idea.intent` reads its coverage this way, because a correction routed to it
may have been raised at either layer.

The entry is one that an earlier action committed, so it is in the record when
the command reads it. A determination in the previous action that should change
the next action's context is therefore written as an entry field by that action
(its records or a route write), not passed as a decision: `review.dispose`'s
correction route sets the coverage on the line it routes; the target action's
command reads it and starts `fresh` or `same`.

Context rules that hold for every action (principle 13: fresh when the
reasoning must not be inherited; same when the conversation is the input) are
stated once in the preamble; an action states only its value or contingency.

**The field is the default, and the route settles the session (owner, 2026-11-16).** An action's `Context` and `Profile` say where the action belongs. When a route to the action is taken, rule `sessions.context` settles which session runs it. Resume is the default: the work continues in the session that already holds it, which for `same` is the session the field names. A reset needs one of that rule's reasons. It is `fresh`, or `fork` when the conversation itself is needed and the same session cannot continue. An action that a route enters with `Context: fresh` states such a reason itself, and is not resumed. A reset that the fields do not require is written as one line with the route's commit (§7). An action whose incoming routes carry this choice gives its own considerations in its Notes, in a paragraph that begins "**Session context.**". The tool shows that paragraph with every route that leads to the action.

**The same in both forms (owner, 2026-11-20).** An action whose `Context` is `either` is the same action here and apart. It starts through its command, which admits it and renders its card; it writes its records or its drafts; and it leaves by its route. A `return` route commits nothing in either form: a route of the caller commits the drafts (§1). No stop is added or removed: an action with a `return` route has no stop here either, and a decision that only the owner can make goes back with its result (§4). So for a simple change one session may run the whole chain: the reviewed plan, `change.execute`, `execute.worker` and `review.delivery`. A change is simple when rule `review.isolation` gives it no isolated review. For any other change `change.execute` runs apart from the target's planner session.

**A review in the same context.** When the session that presides over `review.delivery` is the session that ran `change.execute` for the delivery under review, the review is not independent, and its review entry says so. Rule `review.isolation` still decides when the review steps run in `review.worker`, whose `Context` stays `fresh`.

**Built in two items.** Roadmap item Sb built the hand-on from `idea.research` to `research.execute` in both forms: here, the planner session runs `osgk research.execute <slug> --unit <name>` and its route `return` gives the label back; apart, workers start with `--unit <name>` and return. Item C5 builds those of execution, its tasks and the delivery review. Until C5 builds a hand-on in the same context, the calling action keeps the step in which it does the work itself.

**The built actions.** The action commands (`ACTIONS` in `bin/lib/action-admission.mjs`) are `idea.intent`, `idea.research`, `idea.propose-sequence`, `change.propose` and `research.execute`, and, from item C4, `change.write`, `review.planning` and `review.worker`. `change.write` and `review.planning` have `Context: same` and run in the target's planner session, from the change's worktree; a change and the idea its origin entry names are one target for that session. `review.worker` has `Context: fresh` and the profile `reviewer`: it runs no command, because its session has no shell, and `reviewer-dispatch` starts it and takes its `return` route.

A missing entry behind a `Context:` contingency reads `same` (owner,
2026-10-27): on a first run no earlier action has written it, and there is no
earlier judgment to be fresh from. The mapping therefore lists only the values
the entry can hold and never an "absent" case. Any other entry an action's
command depends on (a `Profile:` contingency, an observed fact) that is missing
makes the action `blocked` at step 0 (before the procedure), with the missing
entry as the cause.

**Isolation (owner, 2026-10-26).** A third stored field, on the gate review actions only: `Isolation: by review.isolation`. The action itself runs in the planner's session (`Context: same`), because it reads the records, settles coverage and rigor, records findings and, for the plan, settles whether execution starts or the plan is held; when rule `review.isolation` says isolate, its review steps run as a delegation to `review.worker` (fresh, `reviewer` profile) and the action waits for the drafts. Isolation is therefore neither a Context value nor a step field.

## 6b. Corrections re-enter as findings (owner, 2026-10-26)

One version of each action serves first runs and corrections; the difference is data the command pastes. Every action command observes one always-used fact, stated once in the preamble: the **open items addressed to this action**. It holds the lines `review.dispose` routed here (each with the entry it corrects, its class and reach), any blocker that stopped this action, the open follow-ups for the action's target (fact `follow-ups.open`), and the lines the command derives itself by comparing each entry this action reads at the base commit recorded on the action's own latest Record with that entry now, with the diff (an artifact is rewritten in place and git keeps every version, so the diff is always available). The preamble rule for the agent: treat each open item as a finding of this action (§3a). The items are the action's input, not a start marker (owner, 2026-10-27; replaces the start step of 2026-10-26): on every entry, first run or not, the procedure runs from its first step, and each step confirms the Record the items do not touch or remakes the one they do, so a later judgment always has everything before it as context; an approval stop is not re-asked when what was approved is unchanged, unless an open item routed to it is an owner question for that stop (§4, where a step may stop). A corrected objective therefore flows forward through the ordinary routes, each downstream action reviewing its own records against the changed input. The record header on everything written says the action was entered from `review.dispose`. Context and Profile stay the action's own settings (§6a); where a fresh planner is wanted for an effectively new correction, it is a contingency on the finding's coverage property.

## 7. Commit convention

Every transition is one commit, made by the route's command, carrying the
action's records, the route's writes, and trailers:

```
idea.intent → idea.research: approve and pursue now

Osgk-From: idea.intent
Osgk-Route: pursue now
Osgk-Decided: approve-and-pursue-now=approve and pursue now
Osgk-To: idea.research
Osgk-Target: idea/<id>
Osgk-Session: planner <reference>
Osgk-Context: fresh, <reason>
Osgk-Writes: idea/intent, research/report, idea-ledger/review
```

`git log --format=%(trailers)` is the routing log. Trailers record that the
transition happened; they are never the current state. State is derived from
the records (an idea with an intent and no change naming it is not started on,
however far its planning got; no state property is written; owner,
2026-10-27). The tool checks that each disposition or blocker entry has a
commit whose trailers name it, and that a trailer names only entries the
commit contains.

`Osgk-Session` names the session that made the commit: its profile, then its reference, as `osgk session` issued it. The line is repeated for each worker session whose drafts the commit carries. A target's sessions are found from these lines (command `session`, `find`). A line records who made a commit. It never says which session is the target's planner session now: the session's own label says that.

`Osgk-Context` is written only when the session context was reset for a reason that the target action's own fields do not require (rule `sessions.context`, "Record a reset"). It names the choice, `fresh` or `branch`, and its reason, in one line. The route's command writes it in the route's commit. When a reset follows a delivery that failed after that commit, the line is stored with the session that was started, and that session's first commit carries it. A route that resumes writes no such line.

For an action whose `Context` is `either`, the line is written each time the work is handed on. It names the action, the choice and the reason: `Osgk-Context: change.execute here, three small tasks`, or `Osgk-Context: research.execute fresh ×2, independent questions`. For a `next` or `re-route` route into such an action, the route's commit carries it. For a `delegate` step, the commit of the caller's route that carries the drafts does. The command that hands the work on writes the line. Sb built it for research: `idea.research`'s route `research complete` writes `Osgk-Context: research.execute here ×<n>, fresh ×<m>, <reason>`: the choice per unit and its reason, as the plan's `Where:` line of each unit records them (several reasons are joined by "; "). Item C5 builds it for execution and its tasks; until then a built command reads `either` as `same` for those actions.

### Where a commit lands

(Item P: owner, 2026-11-17, placement decision, option 3,
`roadmaps/archive/2026-11-30-action-framework/placement-decision.md`; change
`adopt-placement-decision`, design D4.)

- A change's commits are made in its worktree, on `change/<name>`, from
  `change.propose`'s route to `change.complete`'s.
- Commits onto `ideas` are made without a checkout, by B3's method:
  `hash-object`, a temporary index outside every working tree (`read-tree`
  of the current `ideas` tip, `update-index` with the route's paths,
  `write-tree`), `commit-tree`, then `update-ref` with the old tip as a
  guard. If the tip moved, the command looks at what moved. When the new
  commits touch none of the route's paths, it rebuilds the commit on the new
  tip and tries again. When they touch one of them (for example another
  session's `follow-up done` on the same follow-up file), it does not
  rebuild: it stops with nothing lost and names the paths, and the action
  re-reads them from the new tip and applies its writes again before its
  route commits. So a rebuild never takes in or overwrites another
  session's write. The push, under the publication policy, is never forced.
  If it is rejected, the command fetches and applies the same rule to the
  published tip. After a few tries it stops and reports, with nothing lost:
  the drafts stay where they were written. The runtime sets the number of
  tries.
- `change.propose`'s route makes one commit on `change/<name>` and then one
  on `ideas`. Its command writes the id of the first into the `target` of
  the idea's `became` disposition before it makes the second, and a route
  run again after the first commit makes only the second. A draft is written
  in the checkout of the target it belongs to.
  The change folder and the change ledger's origin entry are written in the
  change's worktree. The idea's drafts (its review entries, its `became`
  disposition and the follow-ups it settles) are written in the primary
  checkout, the idea's place, even when `osgk follow-up done` runs from the
  change's worktree; the route's command reads each draft from the checkout
  it was written in.
- So no route's command commits from a working tree that another session
  shares. That is why three questions the A4b adoption left open fall away:
  Q4 (commit only one's own paths), Q5 (a commit landing between admission
  and commit) and Q6 (two commands in one checkout in turn). The one shared
  target, `ideas`, is covered by the old-tip guard.

## 8. Catalogues

Four. Steps reference items by id; the derived sections collect them.

| Catalogue | Item fields | Notes |
|---|---|---|
| Rules | Status, Applies (`always` \| `pasted` \| `fetched` \| `linked`), Summary, Statement, Kit source | `always`: every action follows it, no step cites it. `pasted`: delivered with the card of each action that cites it, in full once per session (§8b). `fetched`: printed by the agent with `osgk rule <id>` when it sees the situation that a line on a card or in the static text names (§8b gives the test). `linked`: delivered by one named command at the moment it applies, and shown on a card in one line (§8b gives the test). |
| Information | Category (artifact \| record \| payload), Status, Definition, Location, Write rules, Entries | What actions *write*. Entries carry Write (append \| update \| rewrite \| tick), Template, and Properties (§8a). `tick`: an entry with two writers (tasks, research questions): its writing action rewrites the body, unticked items only, and the executing action adds the completion marks; a ticked item is never edited or removed (undoing its work is a new item). |
| Facts | Status, Definition, Observed by (helper id, or `record-id › entry.property`), Use (`always` \| `selective`) | What actions *read*. A fact is observed by a helper, or is a property of an entry an earlier action committed. `always`: printed. The action command observes it and prints it on the card of every action whose steps cite it. `selective`: fetched. The agent runs the observing command from the step, which gives the call. The Definition says what the value means, in at most 300 bytes of UTF-8 text (`docs/placement-model.md`, "Facts"). |
| Commands | Kind (action \| route \| helper), Status, Definition, Effects | Action command: profile it renders for, what it commits, helpers it runs, what it renders. Route command: named by a route of any kind (`Command:`, §6) for an effect the target's action command does not have; it commits an `end` route. Helper: callable from steps or commands. |

**Summary (owner, 2026-11-18; the field was named Intent until change `lighter-design-tooling`).** Every rule carries a Summary before its Statement: a summary of the rule written for the agent. It is one or two sentences addressed to the agent in the imperative, saying what the rule requires in general and the main thing it forbids. It is drawn only from the Statement: it adds no duty, no condition and no exception, and where it is shorter than the Statement, the Statement governs. It is at most 350 bytes of UTF-8 text. A card shows it wherever it shows a rule in one line (§8b). Example, `owner.requests`: *Involve the owner only where a decision needs them, and group everything that can be asked at one moment into a single request. Ask only questions whose answer can change something.*

**Statement style (owner, 2026-10-26).** A Statement is written to be read, not only to be complete. It is split into paragraphs of one idea each, at most about 80 words or four sentences; a longer run of conditions becomes two paragraphs or a list. Every paragraph opens with a bold lead phrase of two to five words naming the idea it introduces, followed by a full stop, so the rule can be scanned by its leads. The Summary gives the purpose; the leads give the map; the sentences give the conditions. The same style applies to the Definition of a command or profile when it exceeds one paragraph. Example, the first two paragraphs of `owner.requests`:

> **One request per moment.** Group every owner question or decision that can be asked at the same point into a single request. Ask separately only when an earlier answer could change or reframe a later question, or when the owner asks to go step by step. This governs discovery questions in conversation as well as stops.
>
> **Consequential questions only.** Ask the owner only questions whose answer can change the objective, design, sequence, boundary, risk treatment, proof or choice among credible approaches, and say why each matters and what its answer changes. An internally correctable failure is corrected and rechecked, never presented as an owner decision.

**A command's first paragraph (W1, 2026-11-18).** The first paragraph of a
command's Definition says what the command is for, when a step calls it and
the form of the call, in about 80 words (600 bytes) at most. A card shows a
command by its id, its title and this paragraph (§8b). The rest of the
Definition is the command's contract: what it reads, checks, refuses and
writes. The command prints that part at use, in its usage text, with its
output and with each refusal's fix text, together with the text of each
rule it delivers. The rule covers every command a card shows: a helper a
step cites, the observer of a fact a step cites, and a route's command.

**A command not built yet (W1, 2026-11-18).** Steps name a fact or helper
in `Ref:` as soon as its catalogue entry exists, built or not. While a
command is not built, its Definition opens with one paragraph before the
first paragraph above:

> **Not built yet.** <What to do or read by hand until it is built, in
> one sentence.>

The sentence never tells the agent to do what the Definition or a rule
reserves for the command. It is one of three, in this order. When today's
kit does the same work, it names that command or CLI call. When the
command only reads and nothing forbids the reading, it says what to read
by hand. When the work is the command's alone, it is "Until it is built,
an action that needs it cannot go on: stop and report it."

A card shows the paragraph and, with it, the whole Definition, since no
command prints the rest at use. The item that builds the command removes
the paragraph in its own change.

The paragraph is a mark, not a paragraph of the Definition. It needs no
lead of its own beyond "Not built yet", it does not count toward the
first paragraph's 600 bytes, and a Definition with one paragraph besides
it needs no lead.

Profiles stay a catalogue (Status, Model, Definition): actions reference them,
and a contingent `Profile` maps to more than one.

## 8a. Entries: properties and body

An entry is a block with properties and a body, in the way a Logseq block
carries properties above its text:

```
entry: 5
kind: disposition
record: idea-ledger
idea: export-footnotes
action: change.propose
route: meaning written
date: 2026-11-05
session: planner-20261105-1
source: the owner's approval and the change folder created at 2f7d8c4
purpose: record that the idea became a change, and where
authority: owner, 2026-11-05, "Approve the meaning as presented. Start now."
base: 7c2e4a1
summary: became change export-footnotes @ 2f7d8c4
outcome: became
target: change export-footnotes @ 2f7d8c4

(body: the reason, in prose, if the template asks for one)
```

**The record header (owner, 2026-10-27).** The block opens with the record
header, one record per entry, stated once in the preamble (`record-header`)
and written by the helper: `entry` (ledger entries, numbered chronologically
within their ledger) or `version` (artifact entries), `kind`, `record`, `idea`
or `change`, `action`, `route`, `date`, `session`, `source` (what the action
read or worked on), `purpose` (what it set out to do and why), `authority`
(the owner's words, or none needed), `base` (the commit observed at entry) and
`summary` (the result in one line); the entry's declared properties follow in
the same block, so the whole block is one queryable record. The heading names
the number, the kind, the action and the route; the date is a field, not the
heading. Sequence items carry their fields as `key: value` lines under the
item heading, so ideas, sequences and their items, and changes are observable
from their front matter.

- **Properties** are one-line, machine-readable fields, declared per entry in
  the Information catalogue. They are what routing, contingent Context/Profile
  (§6a) and facts read. A disposition entry may be properties only.
- **Body** is prose under the template's headings. The intent entry is mostly
  body. Nothing reads the body mechanically.

This is one entry kind, not two. The artifact/record distinction is a different
axis: authority and lifecycle (artifacts are protected meaning, mostly body,
rewritten in place through the governed path; records are history, mostly
properties, append-only). Both can carry properties. The planning side is split
on that axis like the change side (owner, 2026-10-24): `idea` and `research`
are artifacts, `idea-ledger` is the record, as `change` and `change-ledger`
are.

The tool checks that a property named anywhere (a fact's `Observed by`, a
contingency) is declared on that entry, and that a route write for an entry with
required properties supplies them.

## 8b. Rule delivery (W1, 2026-11-18)

Each rule's full text reaches a session once. A rule is delivered in one
of three places, by its `Applies` value. W2 built the rendering this
section describes. Provenance: the owner's direction of 2026-11-16 to
"keep always-on only what is essential, and show the rest when needed"
(`sessions.planner`, Kit source); the roadmap's principle that weight is
measured and bounded; and B1b
(`openspec/changes/archive/2026-10-29-runtime-card-efficiency/report.md`),
which found that a reference the agent must fetch saves nothing (H2) and
that text in the instruction file survives compaction (H3).

| What | Delivered | What the card shows |
|---|---|---|
| The rules with `Applies: always`, and the preamble topics every card carried | In the static instruction file, in full. The harness loads it once for a session, and it survives compaction. | One sentence under `# Always-on rules`, which says where they are and that they apply to every step. |
| A rule with `Applies: pasted` | With the card of each action that has a step citing it. | The Statement in full the first time the session is given it; one line on later cards. |
| A rule with `Applies: fetched` | By the agent, with `osgk rule <id>`, when it sees the situation that names the rule. | Nothing under the card's rules. The line that names it sits where the situation arises: in a step, or in a paragraph of a `pasted` or `always` rule. |
| A rule with `Applies: linked` | By a command, in that command's output, at the moment the rule applies. | One line: title, id, Summary and the command that delivers it. |

**The static text.** The static instruction file holds the eleven rules
with `Applies: always` and six preamble topics: `blocked-route`,
`context-rules`, `record-header`, `findings-route`, `open-items` and
`follow-ups`. Their full text is not on a card. The file also holds two
lines that are not rules: how to run `osgk`, and the standing line (see
"How a card reaches the session whole"). The card does not repeat the always-on list. Under its heading `# Always-on rules` it holds one sentence: "The always-on rules and topics are in the session's instruction file, which was loaded when the session started. They apply to every step." The trial of roadmap item M2 ran with that sentence, and its reading found no behaviour that went against an always-on rule (change `trial-outcome-cards`, `evidence.md`). That is one run of one easy task. `open-items` keeps its slot and
Summary under "How to work this action". `how-to-work` stays its own
section, and `how-to-read-a-step` stays off the card.

**Every card shows the summary.** Every card that pastes a rule, or shows it in one line, shows that rule's Summary: as the one line for a `pasted` rule given in full earlier in the session, and as the one line for a `linked` rule. A `fetched` rule's Summary is shown by `osgk rule` and by the front end.

**Full text once per session.** When an action command renders a card
for a session, it prints a `pasted` rule in full only if that session has
not been given it in full. Otherwise it prints one line: title, id and
Summary. These lines sit together under one heading that says the session
was given them in full earlier and how to print one again.

**How the command knows.** The command reads the harness's own record of
the session, found by the session's reference. A rule was given in full
when a message of that record holds the rule's card heading and its text.
The kit keeps no second record of what it printed: a harness may cut a
command's output, and a list of what was printed would then count a rule
the session never received. With no session reference or no readable
record, the command prints everything in full: it errs on the heavy side,
never the light side. A session started `fresh` has no such message, so
its first card is complete.

**How a card reaches the session whole.** A harness may cut or refuse a
command's output, and a card is larger than one tool result may be. So an
action command prints the card in numbered parts, each under the harness's
limit. Each part says in its first line that the card is not complete, and
ends with the exact command for the next part; the last says that the card
is complete. The card's run block gives the number of parts. Change
`planning-action-commands` (roadmap item C3b) first built delivery of the
whole card through the adapter, which put the card in place of the command's
result. The harness's record then held the card, but the model's bridge
refused a result of that size, so the model did not receive it and the
record of rules held was wrong. The owner dropped that way on 2026-11-19. An
action command whose output is going to another program or to a file prints
nothing of the card: it refuses, and says how to run it plainly. A route is
taken only when every part of the action's card is whole in the session's
record: the command reads the record as it does for the rules held, refuses
the route when a part is missing or cut, and names the part and the command
that prints it. A compaction does not undo a read. The owner decided this on
2026-11-19, after a first batch of runs in which agents fetched every part
and cut most of them with a pipe of their own.
Every session also carries one standing line in the static
instruction file, written with the static rule text: run every
`./osgk` command plainly, never piping, cutting or redirecting its
output (a plain `2>&1` is fine). Helper `rule` refuses a cut call as an action command does.
Change `card-delivery-design` (roadmap item W3) compared this design
in live runs with three others: rules by name, an outline then one
step at a time, and rules sent by the harness. The owner chose this
one on 2026-11-20. It was the only one that put every cited rule in
the session whole on every first call without help from a harness,
and no other gave better work for its cost. With the standing line,
the first call was plain in all eight runs, against neither of
C3b's two (`card-delivery-design`, `live-check/assessment.md`).

**What the route check does not prove (gap G16).** The check proves
that every part reached the session before the route, not that the
agent read the whole card before its first steps. No check is added
before the first steps. In the runs of W3, agents fetched every part
as their next calls, and an enforced step order did not stop an
agent working ahead (owner, 2026-11-20).

**Printing a rule again.** Helper `rule` prints the Statement of each rule
or topic named, and writes nothing. The action command also takes an
option that renders the whole card in full. The card says, under the
heading for rules given earlier: if you no longer have a rule's full
text, for example after the conversation was compacted, print it before
the step that cites it.

**Once per session, where the runtime can tell (owner, 2026-11-18).** A command prints a `pasted` rule once per session only where the runtime can tell that the session still holds the rule's full text. The runtime tells from the harness's own record of the session: a rule printed in full before the session's latest compaction, and not kept by it, counts as not given and is printed in full again. An adapter that cannot read such a record treats every rule as not given and prints it in full. The live comparison of change `lighter-design-tooling` (roadmap item W2) supports this design in one run of each option; its `evidence.md` holds the result. Change `v2-session-and-test-environment` (item C3a) built the detection as `bin/lib/given.mjs`. Change `card-delivery-design` (W3) kept this reprinting for the chosen design (owner, 2026-11-20). Its compaction run `fc-1`, like C3b's C-2, did not show it: the agent read card 1 again before the route, so this reprinting has no live proof.

**When a rule is `linked`.** A rule is `linked` only when all three hold:

1. every paragraph of its Statement applies only while one named
   catalogued command runs, or directly after it;
2. no step needs the rule to decide whether to run that command, which
   route to take, or what to ask the owner before the command runs; and
3. the command's Definition can name the moment it delivers the rule.

A rule that fails any part is `pasted`, even when a step does not cite
it.

**How a `linked` rule names its command.** The delivering command's
Definition has one sentence under the lead "**Delivers.**", naming the
rule and the moment. The rule's Statement ends with its "**What carries
it.**" paragraph naming the command. The framework is the one place each
pairing is stated.

**When a rule is `fetched` (owner, 2026-11-20).** A rule is `fetched` when it applies only in a named situation that is rare or special, and the agent can see that situation arise. `docs/placement-model.md`, "When a rule may be fetched", gives the five-part test. No command detects the situation: the agent recognises it from the line that names it and prints the rule with `osgk rule <id>`, which is one call. A rule is `fetched` for every card or for none. A rule that one action's ordinary path needs is `pasted`; where only part of a rule is special, that part is split off under its own id (`docs/placement-model.md`, "A card pastes a rule whole").

**How a `fetched` rule is named.** At least one text that a session receives names the rule's id in a call of `osgk rule`: the text of a step, the Statement of a rule that is `always` or `pasted`, or the Statement of a preamble topic of the static text. The line gives the situation and what to hold back until the rule is read. No step lists a `fetched` rule in `Ref`, and the renderer never pastes one, also when a template names it. A `fetched` rule may name another `fetched` rule in the same way.

**`fetched` and `linked`.** `linked` stays the narrower kind: a rule that applies only while one catalogued command runs, delivered in that command's output. No rule uses it. A command that detects a situation and prints the rule for it is listed in the roadmap under "After cutover".

**What a card shows of a command.** A card shows a helper by its id, its
title and the first paragraph of its Definition (§8, "A command's first
paragraph").
The command itself says the rest of its Definition at use, with each rule
it delivers. While a command's Definition opens with its "Not built yet"
paragraph, the card shows the whole Definition (§8).

**What a card shows of a fact (owner, 2026-11-20).** The card's `# Facts` section opens with one sentence: "The start of this action observed these values at the base that the run block names. Each fact says what its value means, then gives the value." Then each printed fact has its heading, its Definition and its slot. The label of the Definition, the fact's `Use` and the observing helper's paragraph are not shown. An action with no printed fact has no `# Facts` section. The helpers that a step lists under `Ref: helpers` are shown once each, under `# Helpers`.

## 9. Invariants the tool checks

1. Every deciding step (has `Options`) is named by a route, or has a `Stop`, or `Produces` an entry.
2. Labels are unique within the action; every reference to a step resolves to a label.
3. Every record has at least one producing step; every `Produces` names a record entry in the catalogue.
4. Every terminal route (`next`, `re-route`, `end`) commits the action's records whose producing step ran (§5, conditional records); no route lists an action record as its own write. A record that a terminal route may leave unwritten carries a `when:` part (§5).
5. `Decided by` names steps of this action; with an answer, the step is deciding and the answer matches one of its `Options` by prefix; without an answer, it is a precondition.
5a. A route `sets` only properties of the action's Records; a route `writes` no entry that is one of its Records. Removing an earlier version of a conditional record whose condition did not hold on this run is the route's own write, not the record (§5).
6. A `return` route is the action's only route, is decided by a judge step, and its `drafts` items are written by a route of some caller.
7. A `delegate` step names an action with a `return` route, and its `Expects` are that route's `drafts`. The invoked action's `Context` is `fresh` or `either`.
8. A step with `Blocked if` is in an action with a `blocked` route (explicit or the preamble default).
9. Every `Ref` resolves to a rule, fact or helper in the catalogues; a rule with `Applies: always` is cited by no step. A rule with `Applies: fetched` is cited by no step's `Ref`.
10. Every `always` fact is observed by the action command of each action whose steps cite it. The action command fills a slot for exactly those facts.
11. A route's trailer names only entries the commit contains (checked at commit, not at edit).
12. A contingent `Context` or `Profile` names a catalogued entry field, maps every value of it, and maps only to valid contexts (`same`, `fresh`, `fork`, `either`) or catalogued profiles. A contingency that names two records names the same entry and property on each, and both declare it.
13. Every action has `Context` and `Profile`; a fixed `Context` is `same`, `fresh`, `fork` or `either`; the entry a contingency reads is written by some action that can precede this one (a route into it, transitively).
14. A review step names at least one earlier step in `Of`, only catalogue entries in `Against`, no Options and no Stop, and produces the review entry. An open line stops the procedure at the first non-review step after it, where the findings route leaves. A terminal route cannot be taken until every review step has its line in the action's review entry and every line is `pass` or `corrected`; an `open` line selects the default `findings` route to `review.dispose` (owner, 2026-10-26).
16. `Isolation` is `by review.isolation` or absent, only on an action with a review step; an action with it is a caller of `review.worker` (owner, 2026-10-26).
15. A line may be marked `corrected` only if the correction mutated this action's own Records and the attempt count is within `recovery.bounded` and the round limit; otherwise it stays `open` (owner, 2026-10-26).
17. A route's `Command` names a catalogued command of kind `route`; a route carries no Effects of its own (§6, §8).
18. Every rule with `Applies: fetched` is named, in a call of `osgk rule`, by the text of at least one step, by the Statement of a rule with `Applies: always` or `pasted`, or by the Statement of a preamble topic of the static text. A call of `osgk rule` in such a text names only catalogued rules and topics.
19. A step names each fact in its `Ref` in its own text: a fact whose `Use` is `always` by its id in backticks, and a fact whose `Use` is `selective` by a call of the command that observes it. A fact's Definition is at most 300 bytes.

## 10. Worked example: idea.intent

```
## idea.intent · Define the objective

**Purpose:**
Explore and define, with the owner, their concrete practical objective, minimum
definition of done and measures of success; approve it; and send it to research.

**Context:**
same

**Profile:**
planner

**Procedure:**
1. observe `read-context` · Read what exists before asking, including every idea's
   current summary, to find related targets and overlapping work.
   - Ref: facts `idea.summary`
2. judge `develop-objective` · Develop the objective with the owner: the practical
   objective, the minimum definition of done, the measures of success.
   - Ref: rules `planning.minimum-sufficiency`, `planning.protected-meaning`
   - Produces: `idea` › intent
3. review `review-objective` · the objective is sound, sufficient and unique among
   existing ideas; every done item an observable claim
   - Of: `develop-objective`
   - Against: `research` › report
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review
4. judge `approve-and-pursue-now` · Approve and pursue now?
   - Options: approve and pursue now / revise / route elsewhere
   - Ref: step `develop-objective`
   - Stop: always
   - Ask: approve the intent entry as it would be written, or route the idea to an
     existing target instead of writing. Recommend one.
5. act `write-intent` · Write the intent entry exactly as approved.
   - Mutates: the idea artifact's intent entry
   - Produces: `idea` › intent
6. review `review-intent` · the written entry says exactly what the owner approved
   - Of: `write-intent`, `develop-objective`
   - Against: `idea` › intent
   - Ref: rules `review.rigor`
   - Produces: `idea-ledger` › review

**Records:**
- `idea` › intent — `develop-objective`, `write-intent`
- `idea-ledger` › review — `review-objective`, `review-intent`

**Routes:**
- **pursue now** → idea.research
  - Kind: next
  - Decided by:
    - `approve-and-pursue-now` → approve and pursue now
    - `write-intent`
- **route elsewhere** → governance.routing
  - Kind: re-route
  - Decided by:
    - `approve-and-pursue-now` → route elsewhere

**Notes:**
"revise" at `approve-and-pursue-now` returns to `develop-objective`; it is not a route.
```

Derived from this: Stop conditions (step 4); Reviews (steps 3 and 6, self-checks
logged in the action's one `idea-ledger` review entry); Rules (three, pasted or
linked by their `Applies`); Facts (`idea.summary`); Commands (the `idea.intent`
action command). The `blocked` and `findings` routes are the preamble's and are
not repeated. (The example was rewritten to the current names and shape on
2026-10-27, remediation R1+R5; `framework.md`'s idea.intent is the full action,
with its supplied-evidence step. The example keeps the six-step shape that
shows every step type. Since roadmap item M3 `framework.md`'s idea.intent has four
steps: `read-context`, `review-objective` and `review-intent` are no longer steps
of it, and `.openspec-kit/reference/framework-before-m3.md` at commit `e214ba479`
holds the action as it stood.)

## 11. Open points for the owner

- The Self-check section, and one sentence in place of the always-on list on a card: settled 2026-11-20 (owner); written by change `adopt-outcome-cards` (roadmap item M3) in §5 ("The Self-check section") and §8b ("The static text"; the delivery table). Both come from the trial of roadmap item M2, with the refusals `self-check-empty` and `close-incomplete`.

- A rule the agent fetches: settled 2026-11-20 (owner; `roadmaps/archive/2026-11-30-action-framework/owner-direction.md`, "The next phase"); written by change `adopt-outcome-cards` (roadmap item M3) in §2 (row "Rules"), §8 (the Rules row), §8b (the delivery table, "When a rule is `fetched`", "How a `fetched` rule is named", "`fetched` and `linked`") and §9 (invariants 9 and 18). `docs/placement-model.md` gives the test. No run had shown an agent fetching a rule when it was written.

- The layout of a step's text, and the Self-check section in place of a self-review step: settled 2026-11-20 (owner); written by change `adopt-outcome-cards` in §3 ("The layout of a step's text"; "Two kinds of review step"). The trial of roadmap item M2 ran with both.

- Facts printed or fetched: settled 2026-11-20 (owner; `owner-direction.md`, "The next phase": the facts are referenced in the procedure, what is being observed and why, and need no long explanation); written by change `adopt-outcome-cards` in §2 (the Facts row), §8 (the Facts row), §8b ("What a card shows of a fact") and §9 (invariants 10 and 19).

- Work handed on: settled 2026-11-20 (owner; `owner-direction.md`, "The next phase": one pattern for work that is handed on); written by change `adopt-outcome-cards` in §3 (`delegate`), §6a (the value `either`, "The same in both forms", "A review in the same context", "Built in two items"), §7 (`Osgk-Context`) and §9 (invariants 7, 12 and 13). Roadmap item Sb built the research hand-on (change `routes-that-start-sessions`); item C5 builds the others, and until then a built command reads `either` as `same` for them.

- Route commands on any route: decided 2026-10-26 (owner; STATUS decision log); written 2026-10-27 in §6 (the `Command` field and its paragraph) and §8 (the Commands row), remediation R1+R5; the invariant (§9, 17) written 2026-11 (A4a, change `adopt-planning-frame-change-drafts`). Parser and checker support, and the tool's view of each arrow's derived effects (commit, writes and sets, route command, target action command), are roadmap item C1's. First use: `execution-stop` on `review.dispose`'s routes that reach the plan or earlier (A1a).

- Review as a step type (first drafted as a step field the same day): settled 2026-10-26 (owner; `docs/review-design.md`): §3a, the review entry in §5, the default findings route and the blocked target in §6, re-entry in §6b, invariants 14 and 15. The eight review actions are retired; `review.worker` and `review.dispose` remain. The agent wording of 2026-10-26 (§3 review, §3a, §6 route commands, §6b, §8 Intent and Statement style) was adopted 2026-11 by change `adopt-planning-frame-change-drafts` (A4a), subject to the owner's Human Acceptance of that change; the labels keep the decision date. The review, execute and complete cards in `framework.md` keep their own draft marks until A1 and A4b.

- Conditional records: settled 2026-10-25 (owner, planning Q4): a terminal route commits the records whose producing step ran, and the Records line names the condition in text (§5). The `when:` part is the form since 2026-11 (A4a; §5, invariant 4). Until the parser reads it (C1), `framework.md`'s Records lines carry the condition in parentheses after the producing steps and are edited by hand only (STATUS decision C, 2026-10-27). `change › proposal` and `design` became conditional on 2026-10-25 (Q3: the change folder is created only on "start now").

- Where a step may stop: settled 2026-11-02 (owner, A3 acceptance; restated 2026-11-03: "a non blocking stop is only possible when the action itself requires or allows user input"); written 2026-11 in §4 (A4a), with the preamble topics `blocked-route` and `findings-route` pointing to it. `review.dispose`'s card is A1a's; whether it needs a sentence on a routed owner need is A1a's call.

- Two-record contingencies: the §6a form naming the routed entry in either ledger was written 2026-11 (A4a; A3 design D4, audit-rerun PA20). The parser reads one record (`parseContingent`), so `idea.intent`'s Context names `idea-ledger` until C1 reads the form; a missing entry reads `same` either way (owner, 2026-10-27).

- A conditional record's earlier version: removing it is the route's own write (§5, invariant 5a; A4a, 2026-11; A3 design D4). The checker's 5a test matches the entry name in the write's detail, so `idea.propose-sequence`'s single change route describes the rewrite of the artifact; refining the test is C1's.

- Settled 2026-10-24 (owner): step labels, not numbers; Facts a catalogue of what actions read, Information of what they write; entries are properties + body (§8a); several asks may share one stop when the later ask does not change what is presented for the earlier one (so `approve` asked approval and pursue/park together, to spare the owner a round trip, until the parked state went on 2026-10-27); delegation units are the presiding agent's call.

# Plan

One file per change, on the change's branch: `plans/<plan>/plan.md`. Its
approvals, reviews, evidence and completion are in the plan ledger beside
it; earlier versions are in the history.

A section that carries `> When: beyond` is due only for work beyond the simple
path (rule `ratings`). For simple work it is not drafted, asked for or required:
such a plan holds the ratings, Parts affected and the tasks, and its tasks are
written before the ask, so that the one yes covers the whole plan.

The Meaning is the part the owner approves: everything from the Items line
down to the end of Research relied on. The owner approves the Executive
summary; the rest of the Meaning is what it rests on. The Tasks are written
after the approval.

## Entry kind: meaning

```
> Items: the ids of the items this plan delivers, written by the command. One
> item is the default; several only when the owner says so or they cannot be
> delivered apart.
> Risk, Openness, Reach: the three ratings of the work (rule `ratings`), each
> `low`, `middle` or `high`, with one line of reason. `(first guess)` stays
> after a rating until it is made firm, which is due before the ask. They
> decide the path, the plan review, how far research goes and who checks the
> result. The owner sees them and may change one with a word (`govkit level`).
> Risk: can it be undone, would a mistake show at once, how much do the
> objectives stand to gain or lose; the worst answer. Openness: how many
> workable answers the problem allows, as the owner brought it. Reach: how many
> parts in use, depending on each other, the work touches.
Items: <item id>[, <item id>]
Risk: <low | middle | high> (first guess): <one line: why it is rated so>
Openness: <low | middle | high> (first guess): <one line: why it is rated so>
Reach: <low | middle | high> (first guess): <one line: why it is rated so>

## Executive summary
> When: beyond
> Short bullets, one plain sentence each: what will be built, what each item
> adds, what it does in practice, what is left out. It is what the owner
> reviews and approves; the rest of the Meaning is what it rests on.
> Any section may be answered "not applicable: <why>".
- <what the owner reviews and approves, one plain sentence>

## Parts affected
> Written before the tasks. One bullet for each part of the repository the work
> affects: its path in backticks (a folder ends in `/`; `new: dir/file.ext` for
> a part the work creates), what changes there, and what uses it. The last
> bullet names the project's own evidence that was read (logs, measurements,
> check results, records), or says that none bears on the work. A task may touch
> only a file inside a listed part. Reach is rated from this list.
- `<path>`: <what changes there> · used by: <what uses it>
- Evidence read: <the project's own evidence that was read, or "none bears on this work", with the reason>

## Actions that need a yes
> Due on every path. One bullet for each action on the list that always needs
> the owner's words (rule `always`, rule 1; `govkit rule always`, plus any the
> project adds under "Actions that always need a yes" in its own agent rules)
> that the work needs: what it is, where it happens and why the work needs it.
> Or `- none`, with the reason. The merge and push under the project's
> publishing setting are not listed. It is part of what the owner approves, so
> a change to it needs their yes again; a task takes only the actions listed here.
- <the action: what it is, where it happens, why the work needs it>

## What changes where
> When: beyond
> Optional. The concrete thing the owner is most likely to correct later: a
> table or an outline of what changes where, an interface, a schema. Not a
> description of it, and it need not repeat the paths of Parts affected. With
> none, answer "not applicable: <why>".

| Part | Where | What changes |
|---|---|---|
| <part> | <place> | <what changes> |

## Simpler alternatives considered
> When: beyond
> One to three bullets, each a simpler way that was weighed and why it was not
> chosen; or one bullet saying this is the simplest way, and why. The owner
> sees it.
- <a simpler way, and why it was not chosen; or "this is the simplest way", and why>

## Decisions
> When: beyond
> Each decision that shapes how it is built, with its choice, its reason and
> what was rejected.

### <decision>
- **Choice:** <what was chosen>
- **Why:** <why>
- **Rejected:** <the alternative, and why not>

## Risks and assumptions
> When: beyond
> One bullet each: `Assumes: <what is taken as true>`, ending with
> `(checked: <how>)` or `(not checked)`, and `Risk: <what could go wrong> → <what limits the damage>`; or
> "none", with the reason. The owner sees it.
- Assumes: <what is taken as true> (checked: <how> | not checked)
- Risk: <what could go wrong> → <what limits the damage>

## How each scenario is shown
> When: beyond
> One row for each scenario the items add or change. The command wrote the
> first three cells (Item, Requirement, Scenario); leave them. Fill the other
> two in every row: "What the owner will see" in the owner's terms, naming no
> test, file or command, and "Confirmed by": `owner` (the owner looks at or
> runs something) or `proof` (a test or check shows it). The scenarios the
> owner would notice in practice are `owner`.

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| <item id> | <requirement name> | <scenario name> | <what the owner will see> | <owner or proof> |

## Not included
> When: beyond
> What this change will not do; each boundary with another item or an open
> plan.
- <what this change will not do>

## Research relied on
> When: beyond
> The research entries the Meaning rests on, as `#n` each with the one thing
> it settled; or "none needed", with the reason.
- <`#n` and the one thing it settled; or "none needed", with the reason>
```

## Entry kind: tasks

```
## Tasks
> Written after the approval: the tests, the documentation, then the tasks.
> For simple work the tasks are written before the ask, with no Tests or
> Documentation block: a test or a document it needs is a step of a task.
> Read the code each task changes, at the current commit, before writing it.
> Hand a task whose feasibility is unclear to a research worker (`govkit hand
> --unit research`). Add no decision about the meaning and omit none.
> A task states outcomes. Each step names one file and says what becomes true
> there; a step with no file says `(no file)`. Do not prescribe wording: the
> task writes it. A task of more than about eight steps is two tasks. Each task
> traces to a requirement of the items.

### Tests
> When: beyond
> Always filled, so that the plan shows tests were considered: "none", with
> the reason (what proves the change instead); or, for each test added or
> changed, the behaviour it protects, the risk that could break it, why this is
> the cheapest test that shows it, and the task that writes it. A test earns its cost: keep it only while it protects a named accepted
> behaviour against a credible regression risk, by the cheapest faithful
> method; prior cost, apparent rigor or test count never justify keeping one.
> A materially expensive group also states its distinct value, when it runs,
> and the condition for narrowing or retiring it (`govkit standard testing`).

- <"none", with the reason: what proves the change instead>
- or, for each test added or changed: <the behaviour it protects> · <the risk that could break it> · <why this is the cheapest test that shows it> · <the task that writes it>

### Documentation
> When: beyond
> Always filled, so that the plan shows documentation was considered. Only two
> things are documented: the policy or context that shaped or constrained the
> code, and documentation for users. Nothing that can be read from the code.

- <"none", with the reason>
- or, for each document added or changed: <the file> · <its reader> · <which of the two kinds> · <the point to make> · <the task that writes it>

### <n>. <task>
> Realizes: the names of the requirements it realizes, copied exactly, separated by semicolons. The draft lists the names of the items' requirements; some task names each of them.
> Read: the files read to write the task: the code, the tests and the texts it
> changes, and any test, card or rule that today says the opposite. Write each
> path in backticks, relative to the top folder: `dir/file.ext`. For a file the
> task creates, write `new: dir/file.ext`.
> Actions: the approved actions the task takes, each from the Meaning's section
> "Actions that need a yes" or a later yes of the owner with its ledger line,
> separated by semicolons; or `none`. A task without the line takes none.
> Steps: `<n>.<m> <file>: <what becomes true there>`, numbered in order; the
> file is written the same way as in Read, or `(no file)`.
> Proof: one named test or one short check, and its expected result. A proof
> is small: the delivery review can run it once within two minutes. A suite or
> a long job is not a proof, and a plan that gives one has a finding.
> Where: `a worker` is the default, and simple work is always done by a
> worker. Say `here` only for other work, and only for a small, bounded,
> low-risk edit that is cheaper to do in the planning session, and say why it
> is small enough. The test is what it costs in money and in the planning
> session's context: will the tasks crowd that context, or is starting a
> worker for one small correction wasteful. A task done here means a fresh
> session reviews the delivery, or the owner says the planner may. A task
> handed to a worker lets the planning session review it.
> Profile: optional, one line `<profile>: <reason>`. A task runs on the executor
> unless it has this line. Use `cheap-executor` for small mechanical work whose
> proof a command runs, `normal-planner` for work that needs judgment, and any
> other profile (`executor`, `strong-planner`, `normal-architect`,
> `strong-architect`) with the reason it is needed.
Realizes: <the names of the requirements it realizes, separated by semicolons>
Read: <the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite>
Actions: <the approved actions the task takes, separated by semicolons, or none>
- <n>.1 <file>: <what becomes true there>
- <n>.2 (no file): <what becomes true>
Proof: <one named test or one short check, and its expected result>
Where: <a worker, or here: why it is small enough to do in the planning session>
Profile: <optional: a profile, and why this task is on it>
```

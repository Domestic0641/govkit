# Plan

One file per change, on the change's branch: `plans/<plan>/plan.md`. Its
approvals, reviews, evidence and completion are in the plan ledger beside
it; earlier versions are in the history.

The Meaning is the part the owner approves: everything from the Items line
down to the end of Research relied on. The owner approves the Executive
summary; the rest of the Meaning is what it rests on. The Tasks are written
after the approval.

- **Review:** how the plan is reviewed (rule `independent-review`): `check`,
  `review` or `challenge`; and why. The level sets the review steps. The owner
  sees it and may change it with one word (`govkit level`).
- **Executive summary:** short bullets, one plain sentence each: what will be
  built, what each item adds, what it does in practice, what is left out.
  It is what the owner reviews and approves.
- **What changes where:** optional. The concrete thing the owner is most
  likely to correct later: a table or an outline of what changes where, an
  interface, a schema. Not a description of it.
- **Simpler alternatives considered:** one to three bullets, each a simpler
  way that was weighed and why it was not chosen; or one bullet saying this
  is the simplest way, and why. The owner sees it.
- **Decisions:** each decision that shapes how it is built, with its choice,
  its reason and what was rejected.
- **Risks and assumptions:** `Assumes: <what is taken as true> (checked:
  <how> | not checked)` and `Risk: <what could go wrong> → <what limits the
  damage>`, one bullet each; or "none", with the reason. The owner sees it.
- **How each scenario is shown:** one row for each scenario the items add or
  change, by its scenario name, in what the owner will see. It names no
  test, file or command. `govkit open` writes the rows; fill the last two
  cells. Confirmed by is `owner` (the owner looks at or runs something) or
  `proof` (a test or check shows it); the scenarios the owner would notice
  in practice are `owner`.
- **Not included:** what this change will not do; each boundary with another
  item or an open plan.
- **Research relied on:** the research entries the Meaning rests on, as `#n`
  each with the one thing it settled; or "none needed", with the reason.

A task states outcomes. Each step names one file and says what becomes true
there; a step with no file says `(no file)`. Do not prescribe wording: the
task writes it. A task of more than about eight steps is two tasks. Each
task traces to a requirement of the items.

## Entry kind: meaning

```
Items: <item id>[, <item id>]
Review: <check | review | challenge>
Why: <one or two plain lines naming the factors that decided the level>

## Executive summary
- <what the owner reviews and approves, one plain sentence>

## What changes where
<optional: the concrete thing the owner is most likely to correct; delete this section when there is none>

| Part | Where | What changes |
|---|---|---|
| <part> | <place> | <what changes> |

## Simpler alternatives considered
- <a simpler way, and why it was not chosen; or "this is the simplest way", and why>

## Decisions

### <decision>
- **Choice:** <what was chosen>
- **Why:** <why>
- **Rejected:** <the alternative, and why not>

## Risks and assumptions
- Assumes: <what is taken as true> (checked: <how> | not checked)
- Risk: <what could go wrong> → <what limits the damage>

## How each scenario is shown

| Item | Requirement | Scenario | What the owner will see | Confirmed by |
|---|---|---|---|---|
| <item id> | <requirement name> | <scenario name> | <what the owner will see> | <owner or proof> |

## Not included
- <what this change will not do>

## Research relied on
- <`#n` and the one thing it settled; or "none needed", with the reason>
```

## Entry kind: tasks

```
## Tasks

Written after the approval: the tests, the documentation, then the tasks.

### Tests

Always filled, so that the plan shows tests were considered.

- <"none", with the reason: what proves the change instead>
- or, for each test added or changed: <the behaviour it protects> · <the risk that could break it> · <why this is the cheapest test that shows it> · <the task that writes it>

### Documentation

Always filled, so that the plan shows documentation was considered. Only two
things are documented: the policy or context that shaped or constrained the
code, and documentation for users. Nothing that can be read from the code.

- <"none", with the reason>
- or, for each document added or changed: <the file> · <its reader> · <which of the two kinds> · <the point to make> · <the task that writes it>

### <n>. <task>
Realizes: <the names of the requirements it realizes, separated by semicolons>
Read: <the files read to write the task: the code, the tests and the texts it changes, and any test, card or rule that today says the opposite>
- <n>.1 <file>: <what becomes true there>
- <n>.2 (no file): <what becomes true>
Proof: <one named test or one short check, and its expected result>
Where: <a worker, or here: why it is a small, bounded, low-risk edit>
```

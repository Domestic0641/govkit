# Research

> Each entry is its own file, `research/<n>-<slug>.md` on the records branch. Workers' entries are filed by take-in; file your own `note` or `report` entries with `govkit research add <file>`.

## Entry kind: question

```
<header, as `header.md`; `summary` is the question in one line>
concerns: <capabilities or topics; never an item name>
status: open (written by the command)

## Question
> The question and what decision changes on its answer. First question:
> which repository surfaces relate to this work? One question per entry
> (separate multiple entries with `---` and blank lines).

## Where to look
> Surfaces, evidence, and outside sources needed (rule `research`), or run
> `govkit research <name> "<q>" --where "<paths>"`.

## Budget and stop
> Effort cap and stop condition (decision settled, budget spent, or more
> looking will not change the decision).

## Handed to
> Answered here or handed to a worker, and why. For judgement questions
> (what can go, what is a duplicate), add `Profile: strong-executor: <why>`
> on a line of its own; keep counts and lists on the default profile.
```

## Entry kind: report

```
<header, as `header.md`; `summary` is the answer in one line>
concerns: <capabilities or topics; never an item name>
answers: <question entry numbers> (written by the command for a handed report)
outcome: <answered | partly answered | stopped at the budget | blocked>

## Answer
> Answer to each question, separating observation from inference, with
> confidence and limits. If any part is unchecked (and you did not hit
> your effort cap), set `outcome: partly answered` and put the unchecked
> part first.

## Repository surfaces
> Related surfaces found (code, tests, config, docs, records, capabilities,
> open plans): path from repo root in backticks, what it shows, how it
> relates, and `exists`, `exists but not used`, or `missing`. Or "none found"
> with where was searched.

## External sources
> Each source with locator, date or version, what it showed, and options
> found (for real choices); or "none needed".

## What this changes
> What this rules in or out for the purpose, wanted items, or meaning.

## Not checked
> What was left unread or untested, and why.

## Supersedes
> Earlier report overturned and what changed, or "none".
```

## Entry kind: note

```
<header, as `header.md`; `summary` is the answer in one line>
concerns: <capabilities or topics; never an item name>

## Question
> The question and the decision it serves (one or two lines).

## What was read
> Code, tests, and records read (paths from repo root in backticks).

## Answer
> What the repository shows, and confidence (one or two lines).
```

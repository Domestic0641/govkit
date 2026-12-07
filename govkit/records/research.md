# Research

One ledger for the project, on the records branch (`research.md`). Questions, reports
and notes are entries of the same ledger, in the order they were written. Every entry begins with the header in `header.md`, which the command writes.
An entry is added and never edited.
The one exception is a question's `status` line, which is updated when a
report answers it.

## Entry kind: question

```
<header, as `header.md`; `summary` is the question in one line>
concerns: <what the answer serves: a capability, item or plan that exists, else the plan's name>
status: open (written by the command)

## Question
> The question, and the decision it serves: what will be decided differently
> depending on the answer. Written after the owner has said what is wanted.
> The first question is always: which repository surfaces relate to this work?
> A question a report already answers for the present commit is cited, not
> asked again.
> One question is one entry. Several questions are several entries in the
> draft file: a blank line, a line `---`, a blank line, then the next
> question with its own header.
> Any section may be answered "not applicable: <why>".

## Where to look
> The repository and the project's own evidence (logs, measurements, check
> results, records) are always covered. A question whose answer they give
> needs only a short note of what was looked at and found. How far the answer
> goes beyond them follows the lower of the work's ratings for openness and
> risk (rule `research`): at middle a short look for the established practice,
> at high the alternatives compared from outside sources, or new evidence.
> Prefer current primary sources, and record each with its locator and date.

## Budget and stop
> How much effort the answer is worth, and when to stop: when the answer is
> firm enough for the decision, when the budget is spent, or when more looking
> is unlikely to change the decision. A small task needs little; a task with
> real choices (see "Where to look") needs enough outside reading to name the
> options. Research that is short still covers every part of the repository
> the recommendation touches.

## Handed to
> Answered here, or handed to a worker: which, and why.
```

## Entry kind: report

```
<header, as `header.md`; `summary` is the answer in one line>
concerns: <what the answer serves: a capability, item or plan that exists, else the plan's name>
answers: <question entry numbers> (written by the command for a handed report)
outcome: <answered | stopped at the budget | blocked>

## Answer
> The answer to each question. What was observed and what was inferred, kept
> apart. Confidence and limits.
> Any section may be answered "not applicable: <why>".

## Repository surfaces
> Every related surface found: code, tests, configuration, documents,
> records, other capabilities, open plans. For each: the path from the
> repository's top folder in backticks, what it
> shows, how it relates to the question, and one mark: `exists`, `exists but
> not used`, or `missing`. "None found" is an answer, with where was searched.

## External sources
> Each source with its locator, its date or version, and what it showed. For
> a task with real choices, also the options found. Or "none needed", when the
> repository answers the question.

## What this changes
> What the answer rules in or out for the purpose, the wanted items or the
> meaning.

## Not checked
> What was left unread or untested, and why.

## Supersedes
> An earlier report this one overturns, and the finding overturned. Or "none".
```

## Entry kind: note

For a question the planner answers itself, having read the code: a fact about
the repository. One entry, with no question entry and no report. A question
that needs a worker is a question and a report.

```
<header, as `header.md`; `summary` is the answer in one line>
concerns: <what the answer serves: a capability, item or plan that exists, else the plan's name>

## Question
> The question, and the decision it serves. One or two lines.
> Any section may be answered "not applicable: <why>".

## What was read
> The code, tests and records read: each path from the repository's top folder
> in backticks. One or two lines.

## Answer
> What the repository shows, and how sure that is. One or two lines.
```

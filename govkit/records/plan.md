# Plan: <name>

Items: <item id>[, <item id>]

This is the current plan. Its approvals, reviews, evidence and completion
are in the plan ledger beside it; earlier versions are in the history.

## Meaning

Approved by the owner before the tasks are written. Approved by the owner from the summary recorded in the approval entry. What the change makes true is in its
items: the requirements they add, change or remove. The meaning says how.

- **Shown to the owner:** <the concrete thing the owner is most likely to
  correct later, shown at the approval and kept here: an interface, a
  schema, an outline with one sample section, a table of what goes where.
  Not a description of it>
- **Decisions:** <each decision that shapes how it is built, with the
  alternative rejected and why>
- **Measured by:** <one line for each scenario of each requirement the
  items add or change, in what the owner will observe, naming no test,
  file or command:
  - `<item id> · <requirement name> · <scenario number>: <what the owner
    will see>`>
- **Independent review:** <yes | no: why the change is a small, bounded, low-risk edit>
- **Leaves out:** <what this change will not do; each boundary with
  another item or an open plan>
- **Research relied on:** <the research entries this meaning rests on, as
  `#<n>` each with the one thing it settled; or "none needed", with the
  reason>

## Tasks

Written after the approval: the tests, the documentation, then the tasks.
Each task traces to a line of the meaning.

### Tests

Always filled, so that the plan shows tests were considered.

- <"none", with the reason: what proves the change instead>
- or, for each test added or changed: <the behaviour it protects> · <the
  risk that could break it> · <why this is the cheapest test that shows
  it> · <the task that writes it>

### Documentation

Always filled, so that the plan shows documentation was considered. Only
two things are documented: the policy or context that shaped or constrained
the code, and documentation for users. Nothing that can be read from the
code.

- <"none", with the reason>
- or, for each document added or changed: <the file> · <its reader> ·
  <which of the two it is> · <the task that applies it>, followed by the
  wording, drafted here in full

### <n>. <task>

- **Realizes:** <the line of the meaning>
- **Read:** <the files read to write the task, each in backticks: the code, the
  tests and the texts it changes, and any test, card or rule that today says
  the opposite>
- **Do:** <what to change, where>
- **Proof:** <the check or observation, and its expected result>
- **Where:** <a worker, or here: why it is a small, bounded, low-risk edit>

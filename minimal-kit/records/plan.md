# Plan: <name>

Capability: <name> · Wanted item: <item id>

This is the current plan. Its approvals, reviews, evidence and completion
are in the plan ledger beside it; earlier versions are in the history.

## Meaning

Approved by the owner before the tasks are written. Shown to the owner in
these words and recorded unchanged.

- **Delivered changes:** <one line for each change to the capability's
  Delivered part, in one of three forms. `completion` applies exactly these.
  - `add: <the new line>`
  - `change D<n>: <the line as it reads now>` → `<the line as it will read>`
  - `remove D<n>: <the line as it reads now>`, because <reason>
  - or `none`, because <why this change alters nothing the Delivered part
    states>>
- **Other lines affected:** <each other Delivered line or wanted item that
  relies on a line changed or removed above, and what happens to it; or
  "none">
- **Shown to the owner:** <the concrete thing the owner is most likely to
  correct later, shown at the approval and kept here: an interface, a
  schema, an outline with one sample section, a table of what goes where.
  Not a description of it>
- **Decisions:** <each decision that shapes how it is built, with the
  alternative rejected and why>
- **Measured by:** <one line for each done criterion of the wanted item,
  with the criterion's number:
  - `<n>. <the evidence that will show it>`>
- **Independent review:** <no | yes: high stakes | yes: depends on judgment
  | yes: both> — <the reason, when yes>
- **Budget:** <the cost this change is expected to take. Work stops for the
  owner at 1.5 times it>
- **Leaves out:** <what this change will not do; each boundary with
  another capability or an open plan>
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
- **Do:** <what to change, where>
- **Proof:** <the check or observation, and its expected result>
- **Where:** <here, or a separate context, and why>

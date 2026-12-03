# Plan: <name>

Capability: <name> · Wanted item: <item name>

This is the current plan. Its approvals, reviews, evidence and completion
are in the plan ledger beside it; earlier versions are in the history.

## Meaning

Approved by the owner before the tasks are written. Shown to the owner in
these words and recorded unchanged.

- **Delivered, before:** <the lines of the capability's Delivered part that
  this change replaces or removes, quoted; or "nothing: lines are only
  added">
- **Delivered, after:** <those lines as they will read, and each new line.
  `completion` applies exactly this>
- **Decisions:** <each decision that shapes how it is built, with the
  alternative rejected and why>
- **Measured by:** <for each done criterion of the wanted item, the
  evidence that will show it>
- **Independent review:** <no | yes: high stakes | yes: depends on judgment
  | yes: both> — <the reason, when yes>
- **Leaves out:** <what this change will not do>
- **Research relied on:** <research entry numbers, each with the one thing
  it settled>

## Tests

Always filled, so that the plan shows tests were considered.

- <"none", with the reason: what proves the change instead>
- or, for each test added or changed: <the behaviour it protects> · <the
  risk that could break it> · <why this is the cheapest test that shows
  it> · <the task that writes it>

## Documentation

Always filled, so that the plan shows documentation was considered. Only
two things are documented: the policy or context that shaped or constrained
the code, and documentation for users. Nothing that can be read from the
code.

- <"none", with the reason>
- or, for each document added or changed: <the file> · <its reader> ·
  <which of the two it is> · <the task that applies it>, followed by the
  wording, drafted here in full

## Tasks

Written after the approval. Each task traces to a line of the meaning.

### <n>. <task>

- **Realizes:** <the line of the meaning>
- **Do:** <what to change, where>
- **Proof:** <the check or observation, and its expected result>
- **Where:** <here, or a separate context, and why>

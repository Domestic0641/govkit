# Capability: <name>

A capability is a spec: its purpose, and the requirements that are true of
it. The purpose is one file on the records branch. The requirements are one
file on the default branch, beside what they govern. Both are protected
meaning: only the owner changes them. What is wanted next is not here; it
is in the project's wanted items.

## Purpose

Worked out with the owner in `planning`, in its intent part. Approved by
the owner.

- **What it is:** <one or two sentences>
- **Why it exists:** <the owner's objective it serves>
- **Who uses it, and for what:** <the intended use>
- **Scope:** <what it covers> / <what it leaves out>
- **Success:** <how the owner will know the capability is succeeding, at the
  highest level>

## Requirements

Changed only by `completion`, when the owner accepts a change: the command
applies the requirement changes of the items the change delivered. No one
edits this file by hand, except in direct work the owner approved.

### R<n> · <requirement name>
<one plain sentence: what is true. Not how it is built.>

- When <a situation>, then <what happens>.
- When <another situation, an edge case among them>, then <what happens>.

(plan `<name>`)

A requirement's number never changes and is never reused. A removed
requirement keeps its heading, with "(removed)" after its name. Requirements
may be grouped under `##` headings.

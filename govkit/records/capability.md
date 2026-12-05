# Capability

A capability is a spec: its purpose, and the requirements that are true of
it. The purpose is one file on the records branch. The requirements are one
file on the default branch, beside what they govern. Both are protected
meaning: only the owner changes them. What is wanted next is not here; it
is in the project's wanted items.

Each file starts with its title, the capability's name. The purpose has its
header at the foot, under `## Record`.

## Entry kind: purpose

```
# <capability name>

## Purpose
> One bullet for each field, a bold label then the text:
> What it is: one or two sentences.
> Why it exists: the owner's objective it serves.
> Who uses it, and for what: the intended use.
> Scope: what it covers, then what it leaves out, after a slash.
> Success: how the owner will know the capability is succeeding, at the
> highest level.
> Any section may be answered "not applicable: <why>".

- **What it is:** <one or two sentences>
- **Why it exists:** <the owner's objective it serves>
- **Who uses it, and for what:** <the intended use>
- **Scope:** <what it covers> / <what it leaves out>
- **Success:** <how the owner will know the capability is succeeding>

## Record
- <header, as `header.md`; leave `authority` and `summary` empty: the command
  writes the owner's words, and the "What it is" text>
```

## Entry kind: requirements

Changed only by `completion`, when the owner accepts a change: the command
applies the requirement changes of the items the change delivered. No one
edits this file by hand, except in direct work the owner approved.

```
# <capability name>

## Requirements
> (written by the command)
> Written by completion when the owner accepts a change: the requirement changes of the items delivered. A requirement's number never changes and is never reused.

### Requirement: <name> (R<n>)
<One plain sentence: what is true. Not how it is built.>

#### Scenario: <short name>
- WHEN <a situation>
- THEN <what happens>

#### Scenario: <another short name, an edge case among them>
- WHEN <another situation>
- THEN <what happens>

(plan `<name>`)
```

A requirement's number never changes and is never reused. A removed
requirement keeps its heading, with "(removed)" after its number. A scenario
name is unique within its requirement.

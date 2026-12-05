# Wanted item

One file per item, on the records branch: `items/<id>.md`. The wanted items
of a project are one set. An item is one outcome the owner would accept on
its own. It says what is wanted, never how it will be built.

An item's state is derived, never written: it is wanted from its approval,
in progress while an open plan names it, and delivered when a completion
entry names it. Only `dropped` is written, with the owner's words. A
delivered item's file stays, as the record of what was wanted.

The file reads from the top: a title, why, what changes, then the
requirements. Its header is at the foot, under `## Record`.

## Entry kind: item

```
# <title: the outcome in a few words>

## Why
<Two or three plain sentences: what is wrong or missing now, and what the
owner wants instead.>

## What changes
- <What will be true when it is delivered, in the owner's terms.>

## Not included
- <What a reader might expect that this item does not do.>

## Depends on
<"none", or one line for each item that must be delivered first:>
- `<id>`: <the reason>

## Capability: <name>
<One section for each capability the item touches. Each of the three groups
below may be left out.>

### Added requirements

#### Requirement: <name>
<One plain sentence: what will be true.>

##### Scenario: <short name>
- WHEN <a situation>
- THEN <what happens>

### Changed requirements

#### Requirement: <name> (R<n>)
<The requirement as it will read, whole: its sentence and every scenario.>

##### Scenario: <short name>
- WHEN <a situation>
- THEN <what happens>

### Removed requirements

#### Requirement: <name> (R<n>)
Because <the reason>.

## Follow-ups taken up
<Each follow-up this item answers, by id. Or "none".>

## Record
- <header, as `header.md`; `summary` is the outcome in one line; leave
  `authority` empty: the command writes the owner's words there from the route>
- status: <wanted | dropped>
- note: <dropped: the owner's words>
```

The owner accepts a change against the scenarios of the requirements its
items add or change. A scenario has a short name, one `- WHEN` line and one
or more `- THEN` lines. Its name is unique within its requirement. A plan
may refer to a scenario by its number or its name.

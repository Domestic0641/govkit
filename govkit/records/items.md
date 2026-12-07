# Wanted item

One file per item, on the records branch: `items/<id>.md`. The wanted items
of a project are one set. An item is one outcome the owner would accept on
its own. It says what is wanted, never how it will be built.

An item's state is derived, never written: it is wanted from its approval,
in progress while an open plan names it, and delivered when a completion
entry names it. Only `dropped` is written, with the owner's words. A
delivered item's file stays, as the record of what was wanted.

The file reads from the top: a title, why, what it contributes to, what
changes, why this is the least that does it, what the owner will see, then
the requirements. Its header is at the foot, under `## Record`.

## Entry kind: item

```
# <title: a plain outcome in under twelve words>

## Why
> What is wrong today, in the owner's terms, in at most two short sentences
> (about 60 words). What the owner wants instead belongs under What changes.
> Any section may be answered "not applicable: <why>".

## Contributes to
> One bullet for each capability the item touches, named as in its Capability
> section: `- <capability>: <what this item does for that capability's
> purpose, one sentence>`. Then one Objective bullet: `- Objective: <an
> objective the owner has stated for the project (its rules file or the
> owner's words), and how this item serves it>`. The project's objectives are
> in its own `AGENTS.md`.

## What changes
> Three to five bullets in plain words, with no file or function names: what
> will be true when it is delivered, in the owner's terms. An item says what
> is wanted, never how it will be built.

## Why this is the least
> One or two plain sentences: why this is the least that does what is wanted,
> and what a smaller version would leave undone. The owner sees it when asked
> to approve the item.

## You will see
> One to three bullets: what the owner can look at or do to know it works.

## Not included
> What a reader might expect that this item does not do, one bullet each.

## Depends on
> "none", or one line for each item that must be delivered first:
> `- <id>: <the reason>` (backticks round the id are fine).

## Capability: <name>
> One section for each capability the item touches; each of the three groups
> below may be left out. When the item changes the project and no requirement
> of a capability it serves (it changes only how something is built, tested
> or described), the section holds the one line `No requirement changes: <why>`
> and no group below; it still names the capability, and the item's Contributes
> to has its bullet. The owner accepts a change against the scenarios of
> the requirements an item adds or changes. A scenario has a short name, one
> `- WHEN` line and one or more `- THEN` lines; its name is unique within its
> requirement and has no colon. A requirement is one plain sentence: what will
> be true; it holds no design choice. Offer concrete scenarios, the edge cases
> the research found among them, and ask the owner which are right, wrong or
> missing. A changed requirement is written whole, as it will read, with
> every scenario.

### Added requirements
> An added requirement takes no number: write `#### Requirement: <name>`, not
> `(R<n>)`. The number is given when the change is accepted.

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
> Each follow-up this item answers, by id. Or "none".

## Record
- <header, as `header.md`; `summary` and `authority` are written by the
  command: the summary from the title, the authority from the route>
- status: <wanted | dropped>
- note: <dropped: the owner's words>
```

A plan refers to a scenario by its name.

Items written before `Contributes to` and `You will see` existed still read
and show; they are checked again only when drafted again.

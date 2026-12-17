# Wanted item

## Entry kind: item

```
# <title: a plain outcome in under twelve words>

## Why
> What is wrong today, in the owner's terms (at most two short sentences,
> ~60 words). What is wanted instead goes under What changes.
> For simple or in-place work, say briefly why this is enough.

## What changes
> Three to five bullets in plain words (no file or function names): what
> will be true in the owner's terms — what is wanted, never how to build it.

## You will see
> One to three bullets: what the owner can look at or do to know it works.

## Not included
> What a reader might expect that this item does not do, one bullet each.

## Depends on
> "none", or `- <id>: <reason>` for each item that must be delivered first.

## Priority
> Optional. Owner priority or ordering note for Phase 1 recommendation.

## Capability: <name>
> One section per touched capability; omit unused groups below. If no
> requirement changes, write only `No requirement changes: <why>`.
> A requirement is one plain sentence (what will be true, no design choice).
> Offer concrete scenarios (edge cases included) and ask the owner which are
> right, wrong or missing. Write a changed requirement whole with all scenarios.

### Added requirements
> No `(R<n>)` number; assigned at acceptance.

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
> Each follow-up this item answers, by id, or "none".

## Record
- <header, as `header.md`>
- status: <wanted | dropped>
- note: <dropped: the owner's words>
```

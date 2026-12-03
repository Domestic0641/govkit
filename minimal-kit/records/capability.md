# Capability: <name>

The Purpose and Wanted parts are one file on the records branch. The
Delivered part is one file on the default branch.

This is the current statement of the capability. Everything in it is
protected meaning: only the owner changes it. Earlier versions are in the
history, and each approval is in the capability ledger.

## Purpose

Written by `purpose`. Approved by the owner.

- **What it is:** <one or two sentences>
- **Why it exists:** <the owner's objective it serves>
- **Who uses it, and for what:** <the intended use>
- **Scope:** <what it covers> / <what it leaves out>
- **Success:** <how the owner will know the capability is succeeding, at the
  highest level>

## Delivered

Kept in its own file on the default branch. Changed only by `completion`, when the owner accepts a change. States the
requirements and policies that govern what exists. It does not repeat what
the code shows.

- <requirement or policy> (from plan `<name>`)

## Wanted

Written by `planning`. Approved by the owner. The fewest items that deliver
what the owner wants. They are in no fixed order: an item can be planned
when every item it depends on is delivered.

### <item name>

- **Outcome:** <what will be true when it is delivered>
- **Leaves out:** <the boundary>
- **Done when:** <numbered criteria the owner can observe>
- **Contributes:** <which part of the purpose or its success it serves>
- **Depends on:** <the items that must be delivered first, each with the
  reason, or "none">

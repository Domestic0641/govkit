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

- [D<n>] <requirement or policy> (plan `<name>`)

Each line has a number that never changes and is never reused. A plan
names the lines it changes or removes by number, and the command applies
the change. No one edits this part by hand, except in direct work the
owner approved.

## Wanted

Written by `planning`. Approved by the owner. The fewest items that deliver
what the owner wants. They are in no fixed order: an item can be planned
when every item it depends on is delivered. An item's state is derived,
never written: it is in progress when a plan names it, and delivered when
a completion entry does. Dropping an item needs the owner's approval, like
adding one.

### <item name>

- **Id:** <a short name that never changes, even if the item is renamed>

- **Outcome:** <what will be true when it is delivered>
- **Leaves out:** <the boundary>
- **Done when:** <the criteria the owner can observe, one line each:
  - `<n>. <criterion>`>
- **Contributes:** <which part of the purpose or its success it serves>
- **Depends on:** <"none", or the items that must be delivered first, one
  line each:
  - `<id>`: <the reason>>

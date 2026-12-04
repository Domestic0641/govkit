entry: 1
kind: item
record: items
action: planning
route: intent approved
date: 2026-12-04
session: 01a2433f-da2f-7358-8d30-7c53cd9b82f4
authority: Approve
base: b80a089d040937d90d5c0d647c0f306bd12856fd
summary: What is recorded as approved is the text the owner was shown: the owner route refuses when a draft changed after the last check run before asking.
status: wanted
note:

## Outcome
An approval can only be recorded for drafts that are unchanged since the
check the planning session ran just before it asked the owner. If anything
was edited after that check, the kit refuses to record the approval, so the
changed text has to be shown to the owner again.

## Leaves out
How the ask is worded: that is the item `owner-side-of-planning`. It cannot
prove what the owner actually read on screen; it ties the approval to the
last check before asking.

## Depends on
none

## Capability: owner-approvals

### add · What is recorded as approved is what was shown
An owner's approval is recorded only for drafts unchanged since the last check run before the owner was asked.

- When a draft changed after the last check, then the owner route refuses, names the draft, and says to check again and show the owner the changed text.
- When no check was run before the owner route, then the owner route refuses and says to check first.
- When every draft is unchanged since the last check, then the approval is recorded as before.

## Follow-ups taken up
- text-recorded-as-approved-was-not-the-te-20261204

# The move from the old kit carries a project's old model choices into its govkit settings

## Why it matters
Two hosted projects (adr-delivery, alpha-notes) set their own models in .osgk/model-roles.yaml, and this host has ~/.config/osgk/model-roles.yaml; after the move they would silently fall back to govkit's defaults

## What was seen
Planning of model-selection: .osgk/model-roles.yaml in ~/Dev/adr-delivery and ~/Dev/alpha-notes; the move-from-old-kit plan keeps .osgk/ under history/ and carries only what the owner approves into govkit.yaml

## Owner's words
none yet

## Possible approach
Once model-selection lands, the move proposes each old role's default model and effort as the project's models setting; the host file is the owner's to copy

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-06
- session: 01a24b90-2d6f-74f2-aa28-d49d676a6357
- authority: none needed
- base: d052768de
- summary: The move from the old kit carries a project's old model choices into its govkit settings
- for: distribution
- seen-in: model-selection
- status: open
- note: open: A: accept, merge, close the three overlaps as overtaken or duplicates, keep five, file the new duplicate-check follow-up

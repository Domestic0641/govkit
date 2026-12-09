# A project setting that serves the project's own rules or requirements to a plan by the files it touches

## Why it matters
The owner suggested planning rules served as a project overlay; kit-text-changes-show-proof serves kit text by a check the kit owns, since kit text exists only in the kit's repository; another project may want the same for its own files

## What was seen
research 113: path-keyed rules are established practice (Copilot applyTo, Claude Code paths, CODEOWNERS); govkit.yaml actions rules print for every plan of an action, whatever the files

## Owner's words
none yet

## Possible approach
a paths key beside rules in govkit.yaml actions, matched by the in_place glob matcher against the plan's parts and steps

## Not checked
whether any hosted project needs it now

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a2595f-1ed2-7136-b005-b3f25fb637d1
- authority: none needed
- base: 542fe7692
- summary: A project setting that serves the project's own rules or requirements to a plan by the files it touches
- for: new capability
- seen-in: kit-text-changes-show-proof
- project: none
- status: open
- note: open: Yes

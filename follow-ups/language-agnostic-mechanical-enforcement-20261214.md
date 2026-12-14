# Language-agnostic mechanical enforcement for code-design and test-separation standards

## Why it matters
Prompted rules alone are non-deterministic (dagster-etl had 57 cross-test import violations despite a written rule), while govkit must stay language and platform agnostic so language-specific linters/AST tools stay in hosted projects rather than govkit core.

## What was seen
Planning research for code-design-and-test-separation-standard (dagster-etl guided/ AST layer test vs unguarded monoliths; Harness Engineering / Anthropic / Codex deterministic-vs-inferential split)

## Owner's words
"1 but i want to plan the mechanical enforcement as a follow up item so that they are planned together. my concern is that gobkit is langague /platform agnostic and the tooling of mechcnial enformcenet may be language specific?"

## Possible approach
Ratcheted language-agnostic file/test line-count limits in govkit (like text-limits.txt) paired with declarative project check hooks and small native structural-test examples (import direction, pure-core I/O bans, no cross-test imports) per hosted project.

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-14
- session: d2c496e2-23bf-4c89-bc8d-ea544e27f668
- authority: 1 but i want to plan the mechanical enforcement as a follow up item so that they are planned together. my concern is that gobkit is langague /platform agnostic and the tooling of mechcnial enformcenet may be language specific?
- base: cc76b9247
- summary: Language-agnostic mechanical enforcement for code-design and test-separation standards
- for: review
- seen-in: code-design-and-test-separation-standard
- project: none
- raised-by: owner
- status: open
- note:

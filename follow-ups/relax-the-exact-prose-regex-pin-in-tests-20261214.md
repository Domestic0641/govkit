# Relax the exact-prose regex pin in `tests/govkit/records.test.mjs:211`

## Why it matters
asserts `> Level review. Test each risk` verbatim in `plan-ledger.md` rather than testing that the section carries an instruction line, which violates the testing standard's text-assertion rule

## What was seen
`tests/govkit/records.test.mjs:211`

## Owner's words
none yet

## Possible approach
none

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-14
- session: 602638db-49ec-445c-8421-a85a182d2bd7
- authority: none needed
- base: 5827a96bd
- summary: Relax the exact-prose regex pin in `tests/govkit/records.test.mjs:211`
- for: new capability
- seen-in: templates-trimmed
- project: none
- raised-by: agent
- status: taken
- note: taken: all-failing-tests-visible (the owner said: for the second item, as part of the planning will want comprehesnvie resarch not only into coding/architectural/design best practices and test driven development best practices but also agentic frameworks and how they ensure that agents align, review plans and implmentation with these standards. need to find a lightweight, minimum viable solution to ensure that all future projects hosted osgk are developed in a manner that doesnt result in this type of failures. also need research into the dagster etl project which has a much worse probelm in this regard and invetigate what contributed to that, what the probelms are and how govkit could prvent something like that happening in the future. YES)

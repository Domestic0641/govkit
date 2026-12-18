# Require a real non-mocked end-to-end smoke run before delivery review passes on CLI/workflow changes

## Why it matters
Changes like the execution loop passed mocked unit tests and were delivered broken in real use

## What was seen
Owner feedback during single-change-artifact planning (legacy human acceptance and execution-loop delivery failure)

## Owner's words
"I've seen there's numerous instances where GovKit has delivered changes that just don't work. For example, the execution loop was delivered and never worked."

## Possible approach
In verification-integrity, require delivery-check / delivery-review to verify at least one non-mocked end-to-end smoke run (and flag mocked-only proofs) for CLI/workflow changes

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-17
- session: f404f907-3f38-4f2c-8c5e-ddbc93a6682d
- authority: I've seen there's numerous instances where GovKit has delivered changes that just don't work. For example, the execution loop was delivered and never worked.
- base: 6fd7ec5da
- summary: Require a real non-mocked end-to-end smoke run before delivery review passes on CLI/workflow changes
- for: review
- seen-in: single-change-artifact
- project: none
- raised-by: owner
- status: taken
- note: taken: verification-hardening-and-research-citations (the owner said: yes)

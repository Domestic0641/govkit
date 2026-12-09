# Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none

## Why it matters
a project at Large still runs its whole suite at every delivery; the testing standard names selection by changed path as a Large measure, and this repository is likely to be recommended Large soon

## What was seen
planning of small-tests-by-default, 2026-12-09: the owner asked whether govkit selects only the tests that relate to a change; it does not (the plan's Not included)

## Owner's words
"Yes"

## Possible approach
map each test file to the code it exercises (from the runner's coverage or imports); run the mapped tests at delivery and the whole suite on the default branch; compare the two over real changes before relying on it

## Not checked
none

## Record
- entry: 1
- kind: follow-up
- record: follow-ups
- action: follow-up
- route: none
- date: 2026-12-09
- session: 01a25ad9-0321-762d-806d-ce009a234432
- authority: Yes
- base: 8d40ff2f6
- summary: Choose the tests a change runs from the files it touched, for projects at the Large level, trusted only once real changes show it misses none
- for: execution
- seen-in: small-tests-by-default
- project: none
- status: open
- note:

# Plan: kit-text-proof-rule

Items: kit-text-changes-are-proved
Risk: low: Three one-line rules of the project's own in the settings file; reverting the file undoes it, the start of each action shows them, and no requirement or code changes.
Openness: low: Three one-line rules of the project's own in the settings file; reverting the file undoes it, the start of each action shows them, and no requirement or code changes.
Reach: low: Three one-line rules of the project's own in the settings file; reverting the file undoes it, the start of each action shows them, and no requirement or code changes.
Path: in place: the edited govkit.yaml read by the kit settings reader (parseConfig), and the rules for planning, plan-review and delivery-review read back from it

## Done in place

Done by the session the owner talked to, on their yes to what is wanted; no planner, tasks or review. The files changed:

- `govkit.yaml`

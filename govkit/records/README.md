# Records

One artifact (`change.md`) carries a change from backlog `# Intent` (including `Depends on` for ordered sequences and its `### Capability:` blocks) through `# Plan` and `# Delivery`, paired with one append-only `ledger.md`. A queued item is that folder, `plans/<id>/`, on the records branch with `Status: wanted` and the owner's hash-bound Intent approval in its ledger; starting work brings it onto the change's branch.

Named priorities are optional. They live in `priorities.md` on the records branch, and only `govkit priorities` writes that file.

| Record | Kind | Lives on | Entry kinds | Template |
|---|---|---|---|---|
| `capability` | artifact, one file per capability | the default branch | requirements | `capability.md` |
| `research` | one file per entry | the records branch | question, report, note | `research.md` |
| `follow-ups` | one file per follow-up | the records branch | follow-up | `follow-ups.md` |
| `plan` | single change artifact (from backlog Intent through Delivery) | the records branch while queued, then the change's branch | intent, meaning, tasks, delivery | `change.md` |
| `plan-ledger` | ledger, one per change | beside its `change.md` | approval, plan-review, evidence, delivery-review, owner-answer, completion | `plan-ledger.md` |

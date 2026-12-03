# Records

Two kinds of record, kept apart.

- **Artifacts** hold meaning as it stands now: `capability.md` and
  `plan.md`. They are rewritten in place, and earlier versions are in the
  history.
- **Ledgers** hold what happened: approvals, research, reviews, evidence,
  completion and follow-ups. They are append-only: an entry is added and
  never edited. A later entry corrects an earlier one. The two exceptions
  are a status in square brackets (a finding's, a follow-up's) and a
  question's tick.

| Record | Kind | Lives on | Templates |
|---|---|---|---|
| `capability` (purpose, delivered, wanted) | artifact | default branch | `capability.md` |
| `capability-ledger` (approval) | ledger | default branch | `capability-ledger/` |
| `research` (question, report) | ledger, one per capability | default branch | `research/` |
| `follow-ups` (line, note) | ledger, one per project | default branch | `follow-ups/` |
| `plan` (meaning, tasks) | artifact | the change's branch | `plan.md` |
| `plan-ledger` (approval, plan-review, evidence, delivery-review, completion) | ledger | the change's branch | `plan-ledger/` |

Every ledger entry begins with the header in `header.md`, which the command
writes. The command lists a ledger by printing each entry's header summary;
the agent reads the entries the summaries show to be relevant.

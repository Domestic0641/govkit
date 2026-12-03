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

| Record | Kind | Lives on | Entry kinds | Template |
|---|---|---|---|---|
| `capability` | artifact | default branch | purpose, delivered, wanted | `capability.md` |
| `capability-ledger` | ledger, one per capability | default branch | approval | `capability-ledger.md` |
| `research` | ledger, one per capability | default branch | question, report | `research.md` |
| `follow-ups` | ledger, one per project | default branch | line, with an optional note | `follow-ups.md` |
| `plan` | artifact | the change's branch | meaning, tasks | `plan.md` |
| `plan-ledger` | ledger, one per plan | the change's branch | approval, plan-review, evidence, delivery-review, completion | `plan-ledger.md` |

So a capability has one artifact and two ledgers, a plan has one artifact
and one ledger, and the project has one follow-up list.

Every ledger entry begins with the header in `header.md`, which the command
writes. The command lists a ledger by printing each entry's header summary;
the agent reads the entries the summaries show to be relevant.

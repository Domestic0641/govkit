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
| `capability`: Purpose and Wanted | artifact | the records branch | purpose, wanted | `capability.md` |
| `capability`: Delivered | artifact | the default branch, one file per capability | delivered | `capability.md` |
| `capability-ledger` | ledger, one per capability | the records branch | approval, review | `capability-ledger.md` |
| `research` | ledger, one per capability | the records branch | question, report | `research.md` |
| `follow-ups` | one file per follow-up | the records branch | follow-up | `follow-ups.md` |
| `plan` | artifact | the change's branch | meaning, tasks | `plan.md` |
| `plan-ledger` | ledger, one per plan | the change's branch | approval, plan-review, evidence, delivery-review, completion | `plan-ledger.md` |

Three branches:

- **The records branch** is never checked out. Commands commit to it and
  read from it; nothing there is edited in a working tree. It holds what
  the owner wants and why, and what was learned.
- **The default branch** holds each capability's Delivered part beside the
  code it governs. It changes only when a change is merged, so a Delivered
  part that changed underneath shows up as a merge conflict.
- **The change's branch** holds the plan and its ledger, which arrive on
  the default branch with the merge.

Support files (a table, a log, a captured output) are kept in an
`evidence/` folder beside the ledger whose entry names them, and are
committed with that entry.

An item's or a plan's state is never written anywhere. A command derives
it from the entries: what was approved, reviewed, delivered and accepted.

No credentials, personal data or raw transcripts in any record.

Every ledger entry begins with the header in `header.md`, which the command
writes. The command lists a ledger by printing each entry's header summary;
the agent reads the entries the summaries show to be relevant.

# Records

Two kinds of record, kept apart.

- **Artifacts** hold meaning as it stands now: a capability's purpose and
  requirements, a wanted item, a plan. They are rewritten in place, and
  earlier versions are in the history.
- **Ledgers** hold what happened: approvals, research, reviews, evidence,
  completion and follow-ups. They are append-only: an entry is added and
  never edited. A later entry corrects an earlier one. The exceptions are a
  status in square brackets (a finding's), the status line of a follow-up,
  an item or a question. Follow-ups may also move to merged and append
  merged detail.

| Record | Kind | Lives on | Entry kinds | Template |
|---|---|---|---|---|
| `capability`: purpose | artifact, one file per capability | the records branch | purpose | `capability.md` |
| `capability`: requirements | artifact, one file per capability | the default branch | requirements | `capability.md` |
| `items` | one file per wanted item | the records branch | item | `items.md` |
| `governance-ledger` | ledger, one for the project | the records branch | approval, review, withdrawn | `governance-ledger.md` |
| `research` | ledger, one for the project | the records branch | question, report, note | `research.md` |
| `follow-ups` | one file per follow-up | the records branch | follow-up | `follow-ups.md` |
| `plan` | artifact | the change's branch | meaning, tasks | `plan.md` |
| `plan-ledger` | ledger, one per plan | the change's branch | approval, plan-review, evidence, delivery-review, owner-answer, completion | `plan-ledger.md` |

Where each thing lives:

| What | File | Branch |
|---|---|---|
| A capability's purpose | `capabilities/<name>/purpose.md` | records |
| A capability's requirements | `capabilities/<name>.md` | default |
| A wanted item | `items/<id>.md` | records |
| Approvals of what is wanted | `ledger.md` | records |
| Research | `research.md` | records |
| A follow-up | `follow-ups/<id>.md` | records |
| A change's model choice, with the owner's words | `models/<plan>.yaml` (rewritten whole by `govkit models set`, not a ledger) | records |
| A plan, and all that happened to it | `plans/<plan>/plan.md`, `plans/<plan>/ledger.md` | the change's, then default |

Three branches:

- **The records branch** is never checked out. Commands commit to it and
  read from it; nothing there is edited in a working tree. It holds what
  the owner wants and why, and what was learned.
- **The default branch** holds each capability's requirements beside the
  code they govern. They change only when a change is merged.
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

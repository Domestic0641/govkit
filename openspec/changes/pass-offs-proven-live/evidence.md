# Evidence: every pass-off proven live (item R2b)

Entries are recorded under their task numbers as execution goes. The summary for the owner is written last (task 7.2).

## 1.1 The `became` refusal (Automated Evidence 1)

- **Change:** `K/bin/lib/route.mjs` gains `becameUnconfirmed`, which reads the idea's follow-ups through `listFollowUps` (origin `idea <slug>`, status `unconfirmed`, committed and drafted). `K/bin/action.mjs` calls it in `meaning written` after `change-records-missing` and before the preflight and either commit, and refuses `follow-up-unconfirmed (stop)`, naming each id with its `./osgk follow-up point …` and `./osgk follow-up drop …` commands, ending "Nothing was committed."
- **F:** `change.propose` `write-meaning`, item "Follow-ups", names the check. Traced: `K/trace/table/actions.md`, `change.propose` "New text".
- **Proof:** `node K/bin/check-actions.mjs 7`: ok. The new case raises one unconfirmed follow-up with origin `idea one`, then checks the refusal, with HEAD, the index, every ref and the session file unchanged; it then confirms the follow-up (`point`) in one scratch repository and drops it in another, and the route commits both commits as before. With the `throw` disabled, both refusal expectations fail (2 problems), so the case detects the defect.

## 1.2 Group 1 checkers

- `node K/bin/check-all.mjs`: "total 406.5 s on 4 cores, no failures", exit 0. `node K/bin/trace.mjs check`: 0 problems.

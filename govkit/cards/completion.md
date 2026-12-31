## completion · Accept and squash-merge

**Goal:** Put the finished change to the owner and merge it on their yes.

**How to finish:**
- Run `govkit advance <name> --check`. It names everything still missing and prints the ask; settle what is missing before you ask.
- Show the owner the ask in brief plain English: what changed, the test results, the printed lines on growth, loosened tests and budgets, what only the owner can confirm and how, and the offered follow-ups. When a set is over its time budget, run `govkit deliver-check <plan> --fresh` when quiet and trim the slowest tests automatically; only if the overrun is unavoidable and justified to cover its target, record why under `# Delivery > ## Over-budget sets` and explicitly identify it in the acceptance ask so the owner can accept it as part of acceptance. When a cleanup leaves a set (or all feature sets) under half of its budget, offer a lower one.
- End with "Say yes to accept, merge and keep the follow-ups". Never hold acceptance back for something only the owner can confirm; ask them.
- If they turn a follow-up down, first run `govkit follow-up set <id> dropped --owner "<their words>"`. If they set a requirement or scenario aside, first run `govkit advance <name> --waive "<its exact name>" --owner "<their words>"`.
- Run `govkit advance <name> --owner "<their words>"`.

**Note:** A completed plan is never reopened; any later fix is a new change.

**Rules:** `govkit rule findings`, `follow-ups`.

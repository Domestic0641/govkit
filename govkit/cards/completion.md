## completion · Accept and squash-merge

**Goal:** Put the finished change to the owner and merge it on their yes.

**How to finish:**
- Run `govkit advance <name> --check`. It names everything still missing and prints the ask; settle what is missing before you ask.
- Show the owner the ask in brief plain English: what changed, the test results, the printed lines on growth, loosened tests and budgets, what only the owner can confirm and how, and the offered follow-ups. Offer to trim an everyday run over its time budget.
- End with "Say yes to accept, merge and keep the follow-ups". Never hold acceptance back for something only the owner can confirm; ask them.
- If they turn a follow-up down, first run `govkit follow-up set <id> dropped --owner "<their words>"`. If they set a requirement or scenario aside, first run `govkit advance <name> --waive "<its exact name>" --owner "<their words>"`.
- Run `govkit advance <name> --owner "<their words>"`.

**Note:** A completed plan is never reopened; any later fix is a new change.

**Rules:** `govkit rule findings`, `follow-ups`.

## completion · Accept and squash-merge

**Goal:** Put the finished change to the owner and merge it on their yes.

**How to finish:**
- Run `govkit advance <name> --check`. It names everything still missing and prints the ask; settle what is missing before you ask.
- Show the owner the ask in at most about 150 words, plain words with no file names, code or commands: what changed, what was proved, anything noticeable they did not see at the plan (growth, loosened tests, over-budget sets, rules to notice, plan-review notes), what only they can confirm, and the offered follow-ups; give detail when asked. When a set is over its time budget, run `govkit deliver-check <plan> --fresh` when quiet and trim the slowest tests; only if unavoidable, record why under `# Delivery > ## Over-budget sets` and note it in the ask. When a cleanup leaves a set under half its budget, offer a lower one.
- End with "Say yes to accept, merge and keep the follow-ups". Never hold acceptance back for something only the owner can confirm; ask them.
- If they turn a follow-up down, first run `govkit follow-up set <id> dropped --owner "<their words>"`. If they set a requirement or scenario aside, first run `govkit advance <name> --waive "<its exact name>" --owner "<their words>"`.
- Run `govkit advance <name> --owner "<their words>"`.

**Note:** A completed plan is never reopened; any later fix is a new change.

**Rules:** `govkit rule findings`, `follow-ups`.
